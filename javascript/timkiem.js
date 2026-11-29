// từ khóa lấy trên url: timkiem.html?q=...
var params = new URLSearchParams(window.location.search);
var q = params.get("q") || "";

// bỏ dấu để gõ không dấu vẫn tìm được
function boDau(s) {
    return s.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d");
}

var kq = dsSanPham.filter(function (sp) {
    return boDau(sp.ten).includes(boDau(q));
});

var html = "<h2>Tìm thấy " + kq.length + " sản phẩm cho \"" + q + "\"</h2>";

if (kq.length == 0) {
    html += "<p>Không tìm thấy sản phẩm phù hợp!</p>";
}

kq.forEach(function (sp) {
    html += "<div class='tk-card'>";
    html += "<a href='chitietsanpham.html?id=" + sp.id + "'>";
    html += "<img src='../images/" + sp.anh + "'>";
    html += "<h3>" + sp.ten + "</h3>";
    html += "</a>";
    html += "<p class='tk-gia'>" + dinhDangGia(sp.gia) + "</p>";

    if (sp.giaCu > 0) {
        html += "<s>" + dinhDangGia(sp.giaCu) + "</s>";
    }

    html += "</div>";
});

document.getElementById("ketQua").innerHTML = html;
