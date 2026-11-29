// banner trang chủ: lấy vài sản phẩm trong data.js ra làm slide
var dsBanner = [
    { id: 16, nhan: "Di tích Việt Nam", loi: "Lầu niêm yết chiếu chỉ của Kinh thành Huế, thu nhỏ ngay trên bàn làm việc của bạn." },
    { id: 5, nhan: "Công trình thế giới", loi: "Biểu tượng của Paris, mang về ngay trên bàn làm việc để tự tay lắp ráp." },
    { id: 21, nhan: "Công trình thế giới", loi: "Tượng đài tình yêu bằng đá cẩm thạch trắng, thu nhỏ để bạn tự tay hoàn thiện." },
    { id: 12, nhan: "Công trình thế giới", loi: "Cây cầu nổi tiếng nhất London với hai tháp đá và nhịp giữa có thể nâng lên." },
    { id: 8, nhan: "Công trình thế giới", loi: "Công trình tôn giáo lớn nhất thế giới, mô hình nhiều chi tiết cho người thích sưu tầm." }
];
var viTri = 0;

function veBanner() {
    var html = "";

    for (var i = 0; i < dsBanner.length; i++) {
        var sp = layTheoId(dsBanner[i].id);
        var giaCu = "";
        if (sp.giaCu > 0) {
            giaCu = '<span class="banner-gia-cu">' + dinhDangGia(sp.giaCu) + '</span>';
        }

        html += '<div class="banner-slide">'
              + '<div class="banner-text">'
              + '<span class="banner-nhan">' + dsBanner[i].nhan + '</span>'
              + '<h2>' + sp.ten + '</h2>'
              + '<p class="banner-loi">' + dsBanner[i].loi + '</p>'
              + '<p class="banner-gia">' + dinhDangGia(sp.gia) + giaCu + '</p>'
              + '<a href="chitietsanpham.html?id=' + sp.id + '">Xem chi tiết</a>'
              + '</div>'
              + '<img src="../images/' + sp.anh + '" alt="' + sp.ten + '">'
              + '</div>';
    }

    document.getElementById("banner-slides").innerHTML = html;
    hienSlide();
}

// slide nào đúng vị trí thì thêm class active, css lo phần mờ dần
function hienSlide() {
    var ds = document.querySelectorAll(".banner-slide");
    for (var i = 0; i < ds.length; i++) {
        if (i == viTri) {
            ds[i].classList.add("active");
        } else {
            ds[i].classList.remove("active");
        }
    }
}

// nút phải
function tienToi() {
    viTri = viTri + 1;
    if (viTri == dsBanner.length) {
        viTri = 0;
    }
    hienSlide();
}

// nút trái
function luiLai() {
    viTri = viTri - 1;
    if (viTri < 0) {
        viTri = dsBanner.length - 1;
    }
    hienSlide();
}

document.addEventListener("DOMContentLoaded", veBanner);
