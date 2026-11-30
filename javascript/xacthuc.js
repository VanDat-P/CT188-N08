// kiểm tra form đăng nhập + đăng ký
// lỗi hiện ra bằng cách thêm class has-error vào .auth-field (css có sẵn trong auth.css)

function baoLoi(o, coLoi) {
    var khung = o.closest(".auth-field");
    if (coLoi) {
        khung.classList.add("has-error");
    } else {
        khung.classList.remove("has-error");
    }
}

function dangCoLoi(o) {
    return o.closest(".auth-field").classList.contains("has-error");
}

// ô nào đang báo lỗi thì sửa đúng là mất lỗi luôn
function theoDoi(o, ham) {
    var sk = o.type == "checkbox" ? "change" : "input";
    o.addEventListener(sk, function () {
        if (dangCoLoi(o)) ham();
    });
}

function hienThongBao(khung, noiDung) {
    khung.textContent = noiDung;
    khung.style.display = "block";
}

// ---------- đăng nhập ----------
var formDangNhap = document.getElementById("login-form");

if (formDangNhap) {
    var dnEmail = document.getElementById("login-email");
    var dnMatKhau = document.getElementById("login-password");
    var dnThongBao = document.getElementById("login-message");

    function ktDnEmail() {
        var ok = dnEmail.value.trim() != "";
        baoLoi(dnEmail, !ok);
        return ok;
    }

    function ktDnMatKhau() {
        var ok = dnMatKhau.value != "";
        baoLoi(dnMatKhau, !ok);
        return ok;
    }

    theoDoi(dnEmail, ktDnEmail);
    theoDoi(dnMatKhau, ktDnMatKhau);

    formDangNhap.addEventListener("submit", function (e) {
        e.preventDefault();

        var a = ktDnEmail();
        var b = ktDnMatKhau();

        if (a && b) {
            hienThongBao(dnThongBao, "Đăng nhập thành công!");
        } else {
            dnThongBao.style.display = "none";
        }
    });
}

// ---------- đăng ký ----------
var formDangKy = document.getElementById("register-form");

if (formDangKy) {
    var dkTen = document.getElementById("reg-name");
    var dkEmail = document.getElementById("reg-email");
    var dkSdt = document.getElementById("reg-phone");
    var dkMatKhau = document.getElementById("reg-password");
    var dkNhapLai = document.getElementById("reg-confirm");
    var dkDongY = document.getElementById("reg-agree");
    var dkThongBao = document.getElementById("register-message");

    function ktTen() {
        var ok = dkTen.value.trim() != "";
        baoLoi(dkTen, !ok);
        return ok;
    }

    function ktEmail() {
        var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dkEmail.value.trim());
        baoLoi(dkEmail, !ok);
        return ok;
    }

    // 10 chữ số, bắt đầu bằng 0
    function ktSdt() {
        var ok = /^0[0-9]{9}$/.test(dkSdt.value.trim());
        baoLoi(dkSdt, !ok);
        return ok;
    }

    function ktMatKhau() {
        var ok = dkMatKhau.value.length >= 6;
        baoLoi(dkMatKhau, !ok);
        return ok;
    }

    function ktNhapLai() {
        var ok = dkNhapLai.value != "" && dkNhapLai.value == dkMatKhau.value;
        baoLoi(dkNhapLai, !ok);
        return ok;
    }

    function ktDongY() {
        var ok = dkDongY.checked;
        baoLoi(dkDongY, !ok);
        return ok;
    }

    theoDoi(dkTen, ktTen);
    theoDoi(dkEmail, ktEmail);
    theoDoi(dkSdt, ktSdt);
    theoDoi(dkMatKhau, ktMatKhau);
    theoDoi(dkNhapLai, ktNhapLai);
    theoDoi(dkDongY, ktDongY);

    // đổi mật khẩu thì ô nhập lại cũng phải kiểm tra lại
    dkMatKhau.addEventListener("input", function () {
        if (dangCoLoi(dkNhapLai)) ktNhapLai();
    });

    formDangKy.addEventListener("submit", function (e) {
        e.preventDefault();

        // gọi hết để ô nào sai cũng hiện lỗi cùng lúc
        var kq = [ktTen(), ktEmail(), ktSdt(), ktMatKhau(), ktNhapLai(), ktDongY()];

        if (kq.indexOf(false) == -1) {
            hienThongBao(dkThongBao, "Đăng ký thành công! Bạn có thể đăng nhập ngay.");
            formDangKy.reset();
        } else {
            dkThongBao.style.display = "none";
        }
    });
}
