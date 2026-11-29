// giỏ hàng lưu trong localStorage, key là "gio"
function docGio() {
  return JSON.parse(localStorage.getItem("gio") || "[]");
}

// lưu xong thì cập nhật luôn số trên icon giỏ
function luuGio(gio) {
  localStorage.setItem("gio", JSON.stringify(gio));
  capNhatSo();
}

function themVaoGio(id) {
  var gio = docGio();
  var daCo = false;

  for (var i = 0; i < gio.length; i++) {
    if (gio[i].id == id) {
      gio[i].sl++;
      daCo = true;
    }
  }

  if (!daCo) {
    gio.push({ id: id, sl: 1 });
  }

  luuGio(gio);
  alert("Đã thêm vào giỏ hàng");
}

function xoaKhoiGio(id) {
  var gio = docGio();
  var moi = [];

  for (var i = 0; i < gio.length; i++) {
    if (gio[i].id != id) {
      moi.push(gio[i]);
    }
  }

  luuGio(moi);
}

// số lượng <= 0 thì bỏ luôn khỏi giỏ
function doiSoLuong(id, sl) {
  var gio = docGio();
  var moi = [];

  sl = parseInt(sl, 10);
  if (isNaN(sl)) sl = 1;

  for (var i = 0; i < gio.length; i++) {
    if (gio[i].id == id) {
      gio[i].sl = sl;
    }
    if (gio[i].sl > 0) {
      moi.push(gio[i]);
    }
  }

  luuGio(moi);
}

// số nhỏ trên icon giỏ ở header
function capNhatSo() {
  var gio = docGio();
  var tong = 0;

  for (var i = 0; i < gio.length; i++) {
    tong += gio[i].sl;
  }

  var o = document.querySelector(".cart span");
  if (o) o.textContent = tong;
}

// ô tìm kiếm ở header
document.addEventListener("DOMContentLoaded", function () {
  capNhatSo();

  var o = document.querySelector(".search input");
  var nut = document.querySelector(".search button");
  if (!o || !nut) return;

  function timKiem() {
    var tuKhoa = o.value.trim();
    if (tuKhoa != "") {
      location.href = "timkiem.html?q=" + encodeURIComponent(tuKhoa);
    }
  }

  nut.addEventListener("click", timKiem);
  o.addEventListener("keydown", function (e) {
    if (e.key == "Enter") timKiem();
  });
});
