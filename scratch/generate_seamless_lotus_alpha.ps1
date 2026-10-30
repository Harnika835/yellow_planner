$code = @"
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public class LotusPatternProcessor
{
    public static void Process(string inputPath, string outputPath)
    {
        using (Bitmap src = new Bitmap(inputPath))
        {
            int w = src.Width;
            int h = src.Height;

            using (Bitmap dest = new Bitmap(w, h, PixelFormat.Format32bppArgb))
            {
                BitmapData srcData = src.LockBits(new Rectangle(0, 0, w, h), ImageLockMode.ReadOnly, PixelFormat.Format24bppRgb);
                BitmapData destData = dest.LockBits(new Rectangle(0, 0, w, h), ImageLockMode.WriteOnly, PixelFormat.Format32bppArgb);

                int srcBytes = Math.Abs(srcData.Stride) * h;
                byte[] rgbSrc = new byte[srcBytes];
                Marshal.Copy(srcData.Scan0, rgbSrc, 0, srcBytes);

                int destBytes = Math.Abs(destData.Stride) * h;
                byte[] rgbDest = new byte[destBytes];

                int srcStride = srcData.Stride;
                int destStride = destData.Stride;

                for (int y = 0; y < h; y++)
                {
                    int rowSrcIdx = y * srcStride;
                    int rowDestIdx = y * destStride;

                    for (int x = 0; x < w; x++)
                    {
                        int sIdx = rowSrcIdx + (x * 3);
                        int dIdx = rowDestIdx + (x * 4);

                        byte b = rgbSrc[sIdx + 0];
                        byte g = rgbSrc[sIdx + 1];
                        byte r = rgbSrc[sIdx + 2];

                        int lum = (int)(0.299 * r + 0.587 * g + 0.114 * b);

                        if (lum >= 243)
                        {
                            rgbDest[dIdx + 0] = 0;
                            rgbDest[dIdx + 1] = 0;
                            rgbDest[dIdx + 2] = 0;
                            rgbDest[dIdx + 3] = 0; // Transparent
                        }
                        else
                        {
                            int diff = 243 - lum;
                            int alpha = Math.Min(255, (int)(diff * 2.8));

                            byte shadowR = (byte)Math.Max(0, (int)(r * 0.42));
                            byte shadowG = (byte)Math.Max(0, (int)(g * 0.38));
                            byte shadowB = (byte)Math.Max(0, (int)(b * 0.33));

                            rgbDest[dIdx + 0] = shadowB;
                            rgbDest[dIdx + 1] = shadowG;
                            rgbDest[dIdx + 2] = shadowR;
                            rgbDest[dIdx + 3] = (byte)alpha;
                        }
                    }
                }

                Marshal.Copy(rgbDest, 0, destData.Scan0, destBytes);

                src.UnlockBits(srcData);
                dest.UnlockBits(destData);

                dest.Save(outputPath, ImageFormat.Png);
            }
        }
    }
}
"@

Add-Type -TypeDefinition $code -ReferencedAssemblies System.Drawing

[LotusPatternProcessor]::Process(
    "C:\Users\DELL\.gemini\antigravity-ide\brain\e3b09755-94c8-4fb5-b664-13d49b31a9c8\floral_relief_pattern_1793347071664.jpg",
    "c:\yellow-planners-fe\public\images\floral-lotus-pattern-transparent.png"
)

Copy-Item "c:\yellow-planners-fe\public\images\floral-lotus-pattern-transparent.png" "c:\yellow-planners-fe\src\assets\floral-lotus-pattern-transparent.png" -Force

Write-Output "DONE_LOTUS"
