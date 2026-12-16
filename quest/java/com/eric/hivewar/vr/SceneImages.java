package com.eric.hivewar.vr;

import android.content.res.AssetManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.RectF;
import android.graphics.Typeface;
import android.util.Log;

import java.io.IOException;
import java.io.InputStream;

/**
 * Pictures for the native 3D views: the game's own art from the APK's assets/game/assets, decoded here because
 * Android already has the PNG/JPEG decoders. "@logo" is the grab-handle logo, drawn in the title screen's colours;
 * "@font" is the labels' glyph sheet (scene3d.cpp kFont*: ASCII 32..127, 16 x 6 cells).
 * The result is {width, height, then width*height ARGB pixels, top row first}.
 */
final class SceneImages {
    private static final String TAG = "HiveWarVR";

    private SceneImages() {}

    static int[] load(AssetManager assets, String path) {
        Bitmap bmp = "@logo".equals(path) ? logo() : "@font".equals(path) ? font() : decode(assets, path);
        if (bmp == null) return null;
        int w = bmp.getWidth(), h = bmp.getHeight();
        int[] out = new int[2 + w * h];
        out[0] = w;
        out[1] = h;
        bmp.getPixels(out, 2, w, 0, 0, w, h);
        bmp.recycle();
        return out;
    }

    private static Bitmap decode(AssetManager assets, String path) {
        if (assets == null || path.contains("..")) return null;
        BitmapFactory.Options o = new BitmapFactory.Options();
        o.inPremultiplied = false;
        o.inPreferredConfig = Bitmap.Config.ARGB_8888;
        try (InputStream in = assets.open("game/assets/" + path)) {
            return BitmapFactory.decodeStream(in, null, o);
        } catch (IOException e) {
            Log.w(TAG, "scene picture " + path + ": " + e);
            return null;
        }
    }

    private static Bitmap font() {
        final int cols = 16, rows = 6, cellW = 64, cellH = 80;
        Bitmap bmp = Bitmap.createBitmap(cols * cellW, rows * cellH, Bitmap.Config.ARGB_8888);
        Canvas c = new Canvas(bmp);
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        p.setTypeface(Typeface.create("sans-serif-black", Typeface.NORMAL));
        p.setTextAlign(Paint.Align.CENTER);
        p.setTextSize(62);
        p.setStrokeJoin(Paint.Join.ROUND);
        for (int i = 0; i < cols * rows - 1; i++) {
            String s = String.valueOf((char) (32 + i));
            float x = (i % cols + 0.5f) * cellW, y = (i / cols) * cellH + 61;
            p.setTextScaleX(1f);
            p.setTextScaleX(Math.min(1f, (cellW - 14) / Math.max(1f, p.measureText(s))));
            p.setStyle(Paint.Style.STROKE);
            p.setStrokeWidth(10);
            p.setColor(Color.rgb(16, 8, 26));
            c.drawText(s, x, y, p);
            p.setStyle(Paint.Style.FILL);
            p.setColor(Color.WHITE);
            c.drawText(s, x, y, p);
        }
        return bmp;
    }

    private static Bitmap logo() {
        Bitmap bmp = Bitmap.createBitmap(256, 128, Bitmap.Config.ARGB_8888);
        Canvas c = new Canvas(bmp);
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        p.setColor(Color.rgb(36, 18, 58));
        c.drawRoundRect(new RectF(4, 4, 252, 124), 28, 28, p);
        p.setStyle(Paint.Style.STROKE);
        p.setStrokeWidth(6);
        p.setColor(Color.rgb(255, 211, 107));
        c.drawRoundRect(new RectF(4, 4, 252, 124), 28, 28, p);
        p.setStyle(Paint.Style.FILL);
        p.setTypeface(Typeface.create(Typeface.DEFAULT, Typeface.BOLD));
        p.setTextAlign(Paint.Align.CENTER);
        p.setTextSize(44);
        p.setColor(Color.rgb(156, 255, 87));
        c.drawText("HiVE", 128, 60, p);
        p.setTextSize(40);
        p.setColor(Color.rgb(255, 59, 92));
        c.drawText("WAR", 128, 104, p);
        return bmp;
    }
}
