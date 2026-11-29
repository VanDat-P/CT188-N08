var dsSanPham = [
  { id: 1,  ten: "Chùa Một Cột",          gia: 480000, giaCu: 600000, anh: "sp1.jpg", conHang: true,  loai: ["vietnam","chuaden","ditich","congtrinh"], moTa: "Mô hình Chùa Một Cột, biểu tượng kiến trúc của Hà Nội.",
    lichSu: "Chùa Một Cột (Diên Hựu tự) ở Hà Nội được vua Lý Thái Tông cho xây dựng năm 1049. Theo truyền thuyết, nhà vua nằm mơ thấy Phật Bà Quan Âm ngồi trên đài sen dẫn ông đi, nên cho dựng chùa trên một cột đá giữa hồ vuông, mái cong như bông sen nở. Chùa bị phá hủy năm 1954 và được xây lại vào năm 1955, hiện là một biểu tượng của Thủ đô." },
  { id: 2,  ten: "Tháp Rùa",              gia: 250000, giaCu: 0,      anh: "sp2.jpg", conHang: true,  loai: ["vietnam","ditich","congtrinh"], moTa: "Mô hình Tháp Rùa giữa hồ Hoàn Kiếm.",
    lichSu: "Tháp Rùa nằm trên một gò đất nhỏ giữa hồ Hoàn Kiếm, Hà Nội, được xây vào cuối thế kỷ 19. Tháp gắn với truyền thuyết vua Lê Thái Tổ trả gươm thần cho Rùa Vàng sau khi đánh đuổi quân Minh, đó cũng là nguồn gốc của tên gọi Hoàn Kiếm (trả gươm). Tháp có ba tầng, rêu phong cổ kính và là hình ảnh quen thuộc giữa lòng thủ đô." },
  { id: 3,  ten: "Chùa Thiên Mụ",         gia: 590000, giaCu: 690000, anh: "sp3.jpg", conHang: true,  loai: ["vietnam","chuaden","ditich"], moTa: "Mô hình Chùa Thiên Mụ với tháp Phước Duyên bảy tầng.",
    lichSu: "Chùa Thiên Mụ nằm trên đồi Hà Khê, bên bờ sông Hương, Huế. Chùa được chúa Nguyễn Hoàng cho dựng năm 1601 và là một trong những ngôi chùa cổ nổi tiếng nhất cố đô. Tháp Phước Duyên bảy tầng được vua Thiệu Trị cho xây năm 1844, đến nay vẫn là biểu tượng của chùa." },
  { id: 4,  ten: "Dinh Độc Lập",          gia: 780000, giaCu: 0,      anh: "sp4.jpg", conHang: true,  loai: ["vietnam","ditich","congtrinh"], moTa: "Mô hình Dinh Độc Lập (Dinh Thống Nhất).",
    lichSu: "Dinh Độc Lập (Dinh Thống Nhất) ở Thành phố Hồ Chí Minh được xây trên nền Dinh Norodom cũ. Công trình hiện nay do kiến trúc sư Ngô Viết Thụ thiết kế, khởi công năm 1962 và khánh thành năm 1966. Ngày 30/4/1975, xe tăng của quân giải phóng tiến vào dinh, đánh dấu thời khắc kết thúc chiến tranh Việt Nam. Dinh hiện là di tích quốc gia đặc biệt." },
  { id: 5,  ten: "Tháp Eiffel",           gia: 390000, giaCu: 490000, anh: "sp5.jpg", conHang: true,  loai: ["thegioi","congtrinh"], moTa: "Mô hình Tháp Eiffel nổi tiếng của Pháp.",
    lichSu: "Tháp Eiffel ở Paris (Pháp) do kỹ sư Gustave Eiffel cùng đội ngũ của ông thiết kế, xây dựng từ năm 1887 đến năm 1889 để làm cổng vào Triển lãm Thế giới 1889. Tháp làm bằng sắt, cao khoảng 330 m và từng là công trình cao nhất thế giới trong hơn 40 năm. Ban đầu nhiều nghệ sĩ phản đối, nhưng về sau tháp trở thành biểu tượng của nước Pháp." },
  { id: 6,  ten: "Tượng Nữ Thần Tự Do",   gia: 320000, giaCu: 0,      anh: "sp6.jpg", conHang: true,  loai: ["thegioi","congtrinh"], moTa: "Mô hình Tượng Nữ Thần Tự Do của Mỹ.",
    lichSu: "Tượng Nữ Thần Tự Do là món quà của nhân dân Pháp tặng nhân dân Mỹ, nhân dịp kỷ niệm 100 năm Tuyên ngôn Độc lập Hoa Kỳ. Tượng do nhà điêu khắc Frédéric Auguste Bartholdi thiết kế, phần khung bên trong do Gustave Eiffel thực hiện. Tượng được khánh thành năm 1886 trên đảo Liberty ở cảng New York và trở thành biểu tượng của tự do." },
  { id: 7,  ten: "Nhà Hát Opera Sydney",  gia: 690000, giaCu: 810000, anh: "sp7.jpg", conHang: true,  loai: ["thegioi","congtrinh"], moTa: "Mô hình Nhà hát Opera Sydney với mái vỏ sò đặc trưng.",
    lichSu: "Nhà hát Opera Sydney (Úc) do kiến trúc sư người Đan Mạch Jørn Utzon thiết kế, nổi bật với hệ mái hình vỏ sò bên vịnh Sydney. Công trình được xây dựng trong hơn một thập kỷ và khánh thành năm 1973. Năm 2007, nhà hát được UNESCO công nhận là Di sản Thế giới." },
  { id: 8,  ten: "Angkor Wat",            gia: 560000, giaCu: 800000, anh: "sp8.jpg", conHang: true,  loai: ["thegioi","chuaden","ditich","congtrinh"], moTa: "Mô hình quần thể đền Angkor Wat của Campuchia.",
    lichSu: "Angkor Wat ở Campuchia được vua Suryavarman II cho xây vào đầu thế kỷ 12. Ban đầu đây là đền thờ thần Vishnu của Hindu giáo, về sau trở thành nơi thờ Phật. Quần thể được xem là công trình tôn giáo lớn nhất thế giới, nằm trong danh sách Di sản Thế giới của UNESCO từ năm 1992 và có mặt cả trên quốc kỳ Campuchia." },

  { id: 9,  ten: "Khuê Văn Các",          gia: 299999, giaCu: 499999, anh: "Khuê Văn Các.jpg",         conHang: true,  loai: ["vietnam","ditich"], moTa: "Mô hình Khuê Văn Các tại Văn Miếu - Quốc Tử Giám.",
    lichSu: "Khuê Văn Các nằm trong khu Văn Miếu - Quốc Tử Giám, Hà Nội, được xây dựng vào năm 1805 dưới triều Nguyễn. Đây là một gác hai tầng với tám mái và các ô cửa tròn, tên gọi mang ý nghĩa ngợi ca ánh sáng của sao Khuê, tượng trưng cho văn chương. Công trình là một trong những biểu tượng của Hà Nội." },
  { id: 10, ten: "Thành Phố Barcelona",   gia: 199000, giaCu: 269000, anh: "Bà xã.jpg",                conHang: true,  loai: ["thegioi","thanhpho"], moTa: "Mô hình thu nhỏ thành phố Barcelona.",
    lichSu: "Barcelona là thủ phủ vùng Catalonia ở Tây Ban Nha, một thành phố ven Địa Trung Hải nổi tiếng với kiến trúc độc đáo của Antoni Gaudí. Nhà thờ Sagrada Família được khởi công từ năm 1882 và vẫn tiếp tục được xây dựng, bên cạnh Công viên Güell và nhiều công trình khác của ông. Mô hình thu nhỏ giúp bạn mang một góc của thành phố này về ngay trên bàn làm việc." },
  { id: 11, ten: "Nhà thờ Đức Bà",        gia: 399000, giaCu: 0,      anh: "Nhà thờ Đức Bà.jpg",       conHang: false, loai: ["vietnam","nhatho"], moTa: "Mô hình Nhà thờ Đức Bà Sài Gòn.",
    lichSu: "Nhà thờ Đức Bà (Nhà thờ chính tòa Đức Mẹ Vô Nhiễm Nguyên Tội) nằm ở trung tâm Thành phố Hồ Chí Minh, do người Pháp xây dựng từ năm 1863 và khánh thành năm 1880. Đến năm 1895, nhà thờ được hoàn thiện thêm hai tháp chuông cao khoảng 58 m. Nhà thờ mang phong cách kiến trúc Roman, nổi bật với tường gạch đỏ và là một biểu tượng của Sài Gòn." },
  { id: 12, ten: "Cầu Tháp London",       gia: 419000, giaCu: 0,      anh: "Cầu Tháp London.jpg",      conHang: true,  loai: ["thegioi","congtrinh"], moTa: "Mô hình Tower Bridge bắc qua sông Thames.",
    lichSu: "Cầu Tháp London (Tower Bridge) bắc qua sông Thames, nằm cạnh Tháp London ở thủ đô nước Anh. Cầu được khánh thành năm 1894, kết hợp giữa cầu treo và cầu cất, hai nhịp giữa có thể nâng lên để tàu thuyền lớn đi qua. Hai tháp đá nối với nhau bằng lối đi trên cao đã trở thành hình ảnh quen thuộc của London." },
  { id: 13, ten: "Kiến Trúc Trùng Khánh", gia: 149000, giaCu: 299000, anh: "Trùng Khánh.jpg",          conHang: true,  loai: ["thegioi","thanhpho"], moTa: "Mô hình kiến trúc thành phố Trùng Khánh.",
    lichSu: "Trùng Khánh là một thành phố lớn của Trung Quốc, nằm nơi hai con sông Trường Giang và Gia Lăng gặp nhau. Thành phố xây dựng trên địa hình đồi núi nên nhà cửa, đường phố và cầu cống chồng lên nhau theo nhiều tầng. Nơi đây nổi tiếng với những tòa nhà cao tầng san sát trên sườn núi và tuyến tàu điện đi xuyên qua một tòa nhà chung cư." },
  { id: 14, ten: "Đấu Trường La Mã",      gia: 169000, giaCu: 0,      anh: "Đấu trường la mã.jpg",     conHang: true,  loai: ["thegioi","ditich","congtrinh"], moTa: "Mô hình đấu trường Colosseum của La Mã.",
    lichSu: "Đấu trường La Mã (Colosseum) ở thủ đô Rome, Ý, được hoàng đế Vespasian cho khởi công khoảng năm 70 và hoàn thành năm 80 dưới thời hoàng đế Titus. Đây là nơi diễn ra các trận đấu giữa các đấu sĩ và nhiều màn trình diễn khác trước hàng chục nghìn khán giả. Dù đã hư hại theo thời gian, công trình vẫn là biểu tượng của La Mã cổ đại." },
  { id: 15, ten: "Nhà thờ Tân Định",      gia: 599000, giaCu: 0,      anh: "Nhà thờ tân định.jpg",     conHang: false, loai: ["vietnam","nhatho"], moTa: "Mô hình Nhà thờ Tân Định màu hồng nổi tiếng.",
    lichSu: "Nhà thờ Tân Định nằm trên đường Hai Bà Trưng, Thành phố Hồ Chí Minh, được xây dựng từ những năm 1870 và hoàn thành năm 1876. Nhà thờ có phong cách kết hợp Roman và Gothic, nổi bật với màu hồng đặc trưng và tháp chuông cao. Đây là một điểm tham quan quen thuộc của Sài Gòn." },
  { id: 16, ten: "Phu Văn Lâu",           gia: 119000, giaCu: 149000, anh: "Phu Văn Lâu.jpg",          conHang: true,  loai: ["vietnam","ditich"], moTa: "Mô hình Phu Văn Lâu tại Huế.",
    lichSu: "Phu Văn Lâu là tòa lầu nằm trước Kỳ Đài, thuộc Kinh thành Huế, được xây dựng vào đầu thế kỷ 19 dưới triều Nguyễn. Đây là nơi triều đình niêm yết các chiếu chỉ, thông báo quan trọng và công bố kết quả các kỳ thi Hội, thi Đình. Lầu là một trong những di tích tiêu biểu của quần thể Di tích Cố đô Huế." },
  { id: 17, ten: "Bến Nhà Rồng",          gia: 299000, giaCu: 369000, anh: "Bến Nhà Rồng.jpg",         conHang: true,  loai: ["vietnam","ditich"], moTa: "Mô hình Bến Nhà Rồng tại TP. Hồ Chí Minh.",
    lichSu: "Bến Nhà Rồng ở Thành phố Hồ Chí Minh vốn là trụ sở của hãng vận tải đường biển do người Pháp xây dựng vào năm 1863, tên gọi Nhà Rồng xuất phát từ hai con rồng đặt trên nóc nhà. Ngày 5/6/1911, người thanh niên Nguyễn Tất Thành xuống tàu từ bến này để ra đi tìm đường cứu nước. Nay nơi đây là Bảo tàng Hồ Chí Minh - Chi nhánh Thành phố Hồ Chí Minh." },

  { id: 18, ten: "Kim Tự Tháp",           gia: 399999, giaCu: 0,      anh: "Kim Tự Tháp.jpg",          conHang: true,  loai: ["thegioi","ditich","congtrinh","moi"], moTa: "Mô hình Kim tự tháp Ai Cập.",
    lichSu: "Kim tự tháp là lăng mộ của các pharaoh Ai Cập cổ đại, tiêu biểu nhất là nhóm kim tự tháp ở Giza gần thủ đô Cairo. Kim tự tháp lớn nhất của vua Khufu được xây khoảng 4.500 năm trước, ban đầu cao khoảng 146 m và là kỳ quan duy nhất trong bảy kỳ quan thế giới cổ đại còn tồn tại đến ngày nay. Cách người xưa dựng nên công trình này vẫn khiến các nhà nghiên cứu thán phục." },
  { id: 19, ten: "Nhà Thờ Thánh Paul",    gia: 299000, giaCu: 349000, anh: "Nhà Thờ Thánh Paul.jpg",   conHang: true,  loai: ["thegioi","nhatho","congtrinh","moi"], moTa: "Mô hình Nhà thờ Thánh Paul với mái vòm lớn.",
    lichSu: "Nhà thờ Thánh Paul (St Paul's Cathedral) ở London do kiến trúc sư Christopher Wren thiết kế, xây dựng từ năm 1675 đến năm 1710 sau khi nhà thờ cũ bị thiêu rụi trong trận Đại hỏa hoạn London năm 1666. Mái vòm lớn của nhà thờ là một trong những mái vòm nổi tiếng nhất thế giới và từng là điểm cao nhất London suốt hàng thế kỷ." },
  { id: 20, ten: "Tháp Đồng Hồ Big Ben",  gia: 499000, giaCu: 0,      anh: "Tháp Đồng Hồ Big Ben.jpg", conHang: false, loai: ["thegioi","congtrinh","moi"], moTa: "Mô hình tháp đồng hồ Big Ben của nước Anh.",
    lichSu: "Tháp đồng hồ Big Ben nằm ở Cung điện Westminster, London, hoàn thành năm 1859. Thực ra Big Ben là tên của chiếc chuông lớn bên trong tháp, nhưng cái tên này dần được dùng để gọi cả tòa tháp. Từ năm 2012, tháp có tên chính thức là Tháp Elizabeth, nhằm vinh danh Nữ hoàng Elizabeth II nhân dịp 60 năm trị vì." },
  { id: 21, ten: "Đền Taj Mahal",         gia: 319000, giaCu: 379000, anh: "Đền Taj Mahal.jpg",        conHang: true,  loai: ["thegioi","cungdien","ditich","congtrinh","moi"], moTa: "Mô hình đền Taj Mahal của Ấn Độ.",
    lichSu: "Taj Mahal ở thành phố Agra, Ấn Độ, do hoàng đế Shah Jahan của vương triều Mughal cho xây để tưởng nhớ hoàng hậu Mumtaz Mahal. Công trình được khởi công khoảng năm 1632, mất hàng chục năm mới hoàn thiện, làm bằng đá cẩm thạch trắng với nhiều họa tiết nạm đá quý. Taj Mahal được UNESCO công nhận là Di sản Thế giới từ năm 1983." }
];

// hàm định gía: 480000 -> 480.000đ
function dinhDangGia(so) {
  var s = String(so);
  var kq = "";
  var dem = 0;

  for (var i = s.length - 1; i >= 0; i--) {
    kq = s[i] + kq;
    dem++;
    if (dem % 3 == 0 && i > 0) {
      kq = "." + kq;
    }
  }

  return kq + "đ";
}

function layTheoId(id) {
  return dsSanPham.find(function (s) { return s.id == id; });
}

// trang có ?loai=... thì chỉ hiện sản phẩm của loại đó
document.addEventListener("DOMContentLoaded", function () {
  var loai = new URLSearchParams(location.search).get("loai");
  if (!loai) return;

  var box = document.getElementById("danhSachSanPham");
  if (!box) return;

  var ds = [];
  for (var i = 0; i < dsSanPham.length; i++) {
    var s = dsSanPham[i];
    if (loai === "khuyenmai") {
      if (s.giaCu > 0) ds.push(s);
    } else if (s.loai.includes(loai)) {
      ds.push(s);
    }
  }

  var html = "";
  ds.forEach(function (s) {
    var badge = "";
    var giaCu = "";
    if (!s.conHang) badge = '<span class="badge-soldout">Tạm hết hàng</span>';
    if (s.giaCu > 0) giaCu = '<span class="price-old">' + dinhDangGia(s.giaCu) + '</span>';

    html += '<div class="product-card' + (s.conHang ? '' : ' sold-out') + '">'
          + badge
          + '<a href="chitietsanpham.html?id=' + s.id + '"><img src="../images/' + s.anh + '" alt="' + s.ten + '"></a>'
          + '<h3 class="product-name"><a href="chitietsanpham.html?id=' + s.id + '">' + s.ten + '</a></h3>'
          + '<p><span class="price-new">' + dinhDangGia(s.gia) + '</span> ' + giaCu + '</p>'
          + '</div>';
  });

  if (html === "") html = "<p>Chưa có sản phẩm trong danh mục này.</p>";
  box.innerHTML = html;

  // lọc rồi thì ẩn phân trang
  var pt = document.getElementById("phanTrang");
  if (pt) pt.style.display = "none";
});
