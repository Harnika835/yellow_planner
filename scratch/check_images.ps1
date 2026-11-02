Add-Type -AssemblyName System.Drawing
$images = @('sv-wp-budget.jpg', 'sv-wp-timeline.jpg', 'sv-wp-vendor.jpg', 'sv-wp-venue.jpg', 'sv-wp-guest.jpg')
foreach ($name in $images) {
    $bmp = [System.Drawing.Bitmap]::FromFile("c:\yellow-planners-fe\public\images\$name")
    Write-Output "$name : $($bmp.Width) x $($bmp.Height)"
    $bmp.Dispose()
}
