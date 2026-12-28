package com.duttarim.app;

import android.animation.Animator;
import android.animation.Keyframe;
import android.animation.ObjectAnimator;
import android.animation.PropertyValuesHolder;
import android.animation.ValueAnimator;
import android.content.Context;
import android.content.res.Configuration;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.Rect;
import android.graphics.RectF;
import android.graphics.drawable.GradientDrawable;
import android.view.View;
import android.view.animation.PathInterpolator;
import android.widget.FrameLayout;
import android.widget.ImageView;

import java.util.ArrayList;
import java.util.List;

/**
 * Stationary patterned background (with the wordmark), soft turquoise sound
 * waves that keep spreading from behind the card, and the card itself with a
 * soft shadow drawn around it.
 */
final class BrandedSplashView extends FrameLayout {
    final ImageView background;
    final ImageView card;
    final View[] waves = new View[3];
    private final List<Animator> waveAnimators = new ArrayList<>();
    private final int sourceWidth;
    private final int sourceHeight;
    private final float cardX, cardY, cardWidth, cardHeight, margin;

    BrandedSplashView(Context context) {
        super(context);
        boolean night = (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK)
                == Configuration.UI_MODE_NIGHT_YES;
        Bitmap source = BitmapFactory.decodeResource(getResources(), R.drawable.branded_splash);
        sourceWidth = source.getWidth();
        sourceHeight = source.getHeight();
        float k = sourceWidth / 884f;
        // Card bounds in the 884 x 1780 splash master: its inside edge, no shadow.
        cardX = 279 * k;
        cardY = 624 * k;
        cardWidth = 327 * k;
        cardHeight = 333 * k;
        margin = 60 * k;

        background = new ImageView(context);
        background.setImageResource(R.drawable.splash_background);
        background.setScaleType(ImageView.ScaleType.CENTER_CROP);
        addView(background);

        for (int i = 0; i < waves.length; i++) {
            View wave = new View(context);
            GradientDrawable glow = new GradientDrawable();
            glow.setShape(GradientDrawable.OVAL);
            glow.setGradientType(GradientDrawable.RADIAL_GRADIENT);
            glow.setColors(new int[] {
                    Color.argb(77, 48, 196, 196),
                    Color.argb(46, 48, 196, 196),
                    Color.argb(0, 48, 196, 196)
            });
            wave.setBackground(glow);
            wave.setAlpha(0f);
            waves[i] = wave;
            addView(wave);
        }

        card = new ImageView(context);
        card.setImageBitmap(cardWithShadow(source, night));
        card.setScaleType(ImageView.ScaleType.FIT_XY);
        addView(card);
        setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS);
    }

    /** The card cut cleanly from the master, on a transparent margin holding a soft shadow. */
    private Bitmap cardWithShadow(Bitmap source, boolean night) {
        float k = sourceWidth / 884f;
        int w = Math.round(cardWidth + margin * 2), h = Math.round(cardHeight + margin * 2);
        Bitmap out = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
        Canvas canvas = new Canvas(out);
        float r = cardWidth * 0.20f;
        RectF rect = new RectF(margin, margin, margin + cardWidth, margin + cardHeight);
        int fill = night ? Color.rgb(26, 32, 41) : Color.rgb(247, 248, 246);

        Paint wide = new Paint(Paint.ANTI_ALIAS_FLAG);
        wide.setColor(fill);
        wide.setShadowLayer(17 * k, 0, 12 * k, night ? Color.argb(107, 0, 0, 0) : Color.argb(33, 24, 40, 56));
        canvas.drawRoundRect(new RectF(rect.left + 4 * k, rect.top + 6 * k, rect.right - 4 * k, rect.bottom - 2 * k), r, r, wide);
        Paint close = new Paint(Paint.ANTI_ALIAS_FLAG);
        close.setColor(fill);
        close.setShadowLayer(3 * k, 0, 2 * k, night ? Color.argb(77, 0, 0, 0) : Color.argb(20, 24, 40, 56));
        canvas.drawRoundRect(new RectF(rect.left + k, rect.top + k, rect.right - k, rect.bottom - k), r, r, close);

        Path clip = new Path();
        clip.addRoundRect(rect, r, r, Path.Direction.CW);
        canvas.save();
        canvas.clipPath(clip);
        Paint image = new Paint(Paint.FILTER_BITMAP_FLAG);
        canvas.drawBitmap(source,
                new Rect(Math.round(cardX), Math.round(cardY), Math.round(cardX + cardWidth), Math.round(cardY + cardHeight)),
                rect, image);
        canvas.restore();
        return out;
    }

    /** Soft filled waves, one every 0.8 s, each spreading for 2.4 s, until the splash leaves. */
    void startWaves() {
        if (!waveAnimators.isEmpty()) return;
        PathInterpolator ease = new PathInterpolator(0.25f, 0.6f, 0.35f, 1f);
        for (int i = 0; i < waves.length; i++) {
            View wave = waves[i];
            wave.setPivotX(wave.getWidth() * 0.5f);
            wave.setPivotY(wave.getHeight() * 0.5f);
            PropertyValuesHolder alpha = PropertyValuesHolder.ofKeyframe(View.ALPHA,
                    Keyframe.ofFloat(0f, 0f), Keyframe.ofFloat(0.18f, 1f), Keyframe.ofFloat(1f, 0f));
            PropertyValuesHolder scaleX = PropertyValuesHolder.ofKeyframe(View.SCALE_X,
                    Keyframe.ofFloat(0f, 0.55f), Keyframe.ofFloat(0.18f, 0.8f), Keyframe.ofFloat(1f, 2.1f));
            PropertyValuesHolder scaleY = PropertyValuesHolder.ofKeyframe(View.SCALE_Y,
                    Keyframe.ofFloat(0f, 0.55f), Keyframe.ofFloat(0.18f, 0.8f), Keyframe.ofFloat(1f, 2.1f));
            ObjectAnimator animator = ObjectAnimator.ofPropertyValuesHolder(wave, alpha, scaleX, scaleY);
            animator.setDuration(2400);
            animator.setStartDelay(i * 800L);
            animator.setRepeatCount(ValueAnimator.INFINITE);
            animator.setInterpolator(ease);
            animator.start();
            waveAnimators.add(animator);
        }
    }

    void stopWaves() {
        for (Animator animator : waveAnimators) animator.cancel();
        waveAnimators.clear();
    }

    @Override protected void onDetachedFromWindow() {
        stopWaves();
        super.onDetachedFromWindow();
    }

    @Override protected void onLayout(boolean changed, int left, int top, int right, int bottom) {
        int width = right - left, height = bottom - top;
        background.layout(0, 0, width, height);
        float scale = Math.max((float) width / sourceWidth, (float) height / sourceHeight);
        float dx = (width - sourceWidth * scale) / 2f;
        float dy = (height - sourceHeight * scale) / 2f;
        int x = Math.round(dx + (cardX - margin) * scale), y = Math.round(dy + (cardY - margin) * scale);
        int w = Math.round((cardWidth + margin * 2) * scale), h = Math.round((cardHeight + margin * 2) * scale);
        card.layout(x, y, x + w, y + h);
        int cx = x + w / 2, cy = y + h / 2;
        int size = Math.round(cardWidth * scale * 1.5f);
        for (View wave : waves) {
            wave.layout(cx - size / 2, cy - size / 2, cx + size / 2, cy + size / 2);
            ((GradientDrawable) wave.getBackground()).setGradientRadius(size / 2f);
        }
    }
}
