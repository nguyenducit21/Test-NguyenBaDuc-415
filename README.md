
## Cách xử lý logic Play/Pause khi cuộn trang

Video xuất hiện trên màn hình
    Observer phát hiện video đang nằm trong vùng nhìn thấy
    Nếu mức hiển thị đạt từ 70%(threshold: 0.7) trở lên
    Thực hiện video.play()

Người dùng cuộn sang video khác
    Video cũ không còn nằm trong vùng nhìn thấy
    Observer kích hoạt lại
    Thực hiện video.pause()