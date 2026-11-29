// banner trang chủ
var dsAnh = ["banner.png", "banner2.png", "banner3.png"];
var viTri = 0;

function doiAnh() {
    document.getElementById("anhBanner").src = "../images/" + dsAnh[viTri];
}

// nút phải
function tienToi() {
    viTri = viTri + 1;
    if (viTri == dsAnh.length) {
        viTri = 0;
    }
    doiAnh();
}

// nút trái
function luiLai() {
    viTri = viTri - 1;
    if (viTri < 0) {
        viTri = dsAnh.length - 1;
    }
    doiAnh();
}
