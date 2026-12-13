// QuestPorts diagnostic logging, Java side (standard: QUEST_HANDOFF.md "Diagnostic logs").
// Call QuestLog.start(this) first thing in the activity's onCreate. Tees this process's own logcat (native output,
// Java, crashes, QUESTLOG PERF/MARK lines from quest_log.h) into
//   /sdcard/Android/data/<package>/files/logs/session-YYYYMMDD-HHMMSS.log   (last 10 sessions kept)
// with a device/app header and a memory line every 10 s. Pull with D:\Dev\QuestPorts\tools\pull_quest_logs.py.
// An app may always read its own log lines (no READ_LOGS permission needed for its own pid).
// Canonical copy: D:\Dev\QuestPorts\tools\native\QuestLog.java (change only the package line when copying).
package com.eric.hivewar.vr;

import android.app.ActivityManager;
import android.content.Context;
import android.content.pm.PackageInfo;
import android.os.Build;
import android.os.Debug;
import android.os.Process;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStreamReader;
import java.io.OutputStreamWriter;
import java.io.Writer;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.Arrays;
import java.util.Date;
import java.util.Locale;

public final class QuestLog {
    private static final int KEEP_SESSIONS = 10;
    private static final long PERF_INTERVAL_MS = 10_000;
    private static boolean sStarted;

    private QuestLog() {}

    public static synchronized void start(Context context) {
        if (sStarted) return;
        sStarted = true;
        try {
            File dir = new File(context.getExternalFilesDir(null), "logs");
            if (!dir.isDirectory() && !dir.mkdirs()) return;
            prune(dir);
            String stamp = new SimpleDateFormat("yyyyMMdd-HHmmss", Locale.US).format(new Date());
            Writer out = new OutputStreamWriter(new FileOutputStream(new File(dir, "session-" + stamp + ".log")),
                    StandardCharsets.UTF_8);
            writeHeader(context, out, dir);
            startLogcatTee(out);
            startPerf(context, out);
        } catch (Exception e) {
            android.util.Log.w("QUESTLOG", "QuestLog disabled: " + e);
        }
    }

    private static void prune(File dir) {
        File[] old = dir.listFiles((d, name) -> name.startsWith("session-") && name.endsWith(".log"));
        if (old == null) return;
        Arrays.sort(old);
        for (int i = 0; i < old.length - (KEEP_SESSIONS - 1); i++)
            if (!old[i].delete()) android.util.Log.w("QUESTLOG", "could not prune " + old[i]);
    }

    private static void writeHeader(Context context, Writer out, File dir) throws Exception {
        String version = "?";
        try {
            PackageInfo pi = context.getPackageManager().getPackageInfo(context.getPackageName(), 0);
            version = pi.versionName + " (" + pi.getLongVersionCode() + ")";
        } catch (Exception ignored) {
            // Header still useful without the version.
        }
        synchronized (out) {
            out.write("INFO " + context.getPackageName() + " " + version + "\n");
            out.write("INFO device " + Build.MANUFACTURER + " " + Build.MODEL + " | Android " + Build.VERSION.RELEASE
                    + " (API " + Build.VERSION.SDK_INT + ") | build " + Build.DISPLAY + "\n");
            out.write("INFO log dir " + dir + " | pid " + Process.myPid() + "\n");
            out.flush();
        }
    }

    // logcat --pid streams this process only; -v threadtime keeps timestamps and levels (E/W/I) for pull_quest_logs.
    private static void startLogcatTee(Writer out) {
        Thread t = new Thread(() -> {
            try {
                java.lang.Process p = new ProcessBuilder("logcat", "-v", "threadtime", "--pid=" + Process.myPid())
                        .redirectErrorStream(true).start();
                BufferedReader in = new BufferedReader(new InputStreamReader(p.getInputStream(), StandardCharsets.UTF_8));
                String line;
                long lastFlush = 0;
                while ((line = in.readLine()) != null) {
                    synchronized (out) {
                        out.write(line);
                        out.write('\n');
                        long now = System.currentTimeMillis();
                        if (now - lastFlush > 1000 || line.contains(" E ") || line.contains("MARK")) {
                            out.flush();   // errors and marks hit the disk at once, in case a crash follows
                            lastFlush = now;
                        }
                    }
                }
            } catch (Exception e) {
                android.util.Log.w("QUESTLOG", "logcat tee stopped: " + e);
            }
        }, "QuestLog-logcat");
        t.setDaemon(true);
        t.start();
    }

    private static void startPerf(Context context, Writer out) {
        ActivityManager am = (ActivityManager) context.getSystemService(Context.ACTIVITY_SERVICE);
        Thread t = new Thread(() -> {
            ActivityManager.MemoryInfo mi = new ActivityManager.MemoryInfo();
            while (true) {
                try {
                    Thread.sleep(PERF_INTERVAL_MS);
                    am.getMemoryInfo(mi);
                    String line = String.format(Locale.US, "%tT PERF pss %d MB | native heap %d MB | device free %d MB%s\n",
                            new Date(), Debug.getPss() / 1024, Debug.getNativeHeapAllocatedSize() >> 20,
                            mi.availMem >> 20, mi.lowMemory ? " LOW-MEMORY" : "");
                    synchronized (out) {
                        out.write(line);
                        out.flush();
                    }
                } catch (InterruptedException e) {
                    return;
                } catch (Exception e) {
                    android.util.Log.w("QUESTLOG", "perf line failed: " + e);
                }
            }
        }, "QuestLog-perf");
        t.setDaemon(true);
        t.start();
    }
}
