/* ==========================================================================
   ATSCARE REAL DATA REPOSITORY (Extracted from https://atscare.com/)
   Used for Interactive Search, Doctor Detail Hydration & Filtering
   ========================================================================== */

window.ATSCARE_DATA = {
  company: {
    brand: "ATSCARE",
    legalName: "Công ty Cổ phần Đầu tư An Trường Sinh",
    centerName: "Trung tâm phát triển ứng dụng CNTT lĩnh vực Y tế ATS",
    hotlineDisplay: "0987.509.768",
    hotlineTel: "0987509768",
    northOffice: "Số 5 Dương Lâm, Văn Quán, Hà Đông, Hà Nội",
    southOffice: "Số 6 đường Dương Đình Nghệ, Phường 8, Quận 11, TP. Hồ Chí Minh"
  },

  doctors: [
    {
      slug: "bs-nguyen-dinh-lien",
      name: "TS.BS Nguyễn Đình Liên",
      degree: "Tiến sĩ, Bác sĩ",
      role: "Trưởng khoa Phẫu thuật Thận - Tiết niệu và Nam học",
      hospital: "Bệnh viện E Trung ương",
      specialty: "Nam học & Tiết niệu",
      specialtyKey: "nam-hoc",
      experience: "18+ năm kinh nghiệm",
      image: "assets/images/doctors/bslien.png",
      summary: "Trưởng khoa Phẫu thuật Thận - Tiết niệu và Nam học, Bệnh viện E. Giảng viên ĐH Y Dược Quốc gia HN & ĐH Y Hà Nội. Chuyên gia tiên phong công nghệ Rezum (USA) điều trị U phì đại tiền liệt tuyến.",
      highlights: [
        "Từng công tác tại Bệnh viện Việt Đức, Bệnh viện Đại học Y Hà Nội",
        "Trưởng khoa Phẫu thuật Thận - Tiết niệu & Nam học tại Bệnh viện E Trung ương",
        "Giảng viên Đại học Y Dược - ĐHQG Hà Nội và Đại học Y Hà Nội",
        "Chuyên gia tiên phong ứng dụng liệu pháp hơi nước Rezum (USA) tại Việt Nam"
      ],
      services: [
        { title: "Điều trị U phì đại tiền liệt tuyến (Công nghệ Rezum)", desc: "Không phẫu thuật, không nằm viện, bảo tồn chức năng sinh lý nam giới, giảm nhanh tiểu đêm và tiểu khó." },
        { title: "Điều trị Sỏi thận & Tiết niệu", desc: "Nội soi tán sỏi laser, phẫu thuật nội soi ít xâm lấn cho sỏi thận phức tạp, nhiễm trùng tiết niệu, bàng quang tăng hoạt." },
        { title: "Khám & Điều trị Nam khoa", desc: "Rối loạn cương dương, xuất tinh sớm, vô sinh nam, suy giảm testosterone, bệnh lý tinh hoàn." },
        { title: "Viêm thận & Suy thận", desc: "Chẩn đoán, theo dõi chức năng thận và tư vấn phác đồ kiểm soát suy thận cấp – mạn tính." }
      ],
      schedule: "Thứ 2 – Thứ 7 (Đặt lịch trước qua ATSCARE để được sắp xếp khung giờ ưu tiên)",
      faq: [
        { q: "Công nghệ Rezum do TS.BS Nguyễn Đình Liên thực hiện có phải nằm viện không?", a: "Không. Liệu pháp hơi nước Rezum thực hiện ngoại trú trong khoảng 10–15 phút, không vết mổ, không cần gây mê toàn thân và bệnh nhân có thể hồi phục sinh hoạt bình thường chỉ sau vài ngày." },
        { q: "Khám Nam khoa với TS.BS Nguyễn Đình Liên có bảo mật thông tin không?", a: "Toàn bộ thông tin cá nhân và hồ sơ bệnh án của bệnh nhân được bảo mật tuyệt đối theo quy định y tế." }
      ],
      relatedLink: "dich-vu-rezum.html"
    },
    {
      slug: "bs-pham-gia-du",
      name: "ThS.BSNT Phạm Gia Dự",
      degree: "Thạc sĩ, Bác sĩ Nội trú",
      role: "Phó trưởng khoa Ngoại Thần kinh",
      hospital: "Bệnh viện K Trung ương",
      specialty: "Phẫu thuật Thần kinh & Cột sống",
      specialtyKey: "than-kinh",
      experience: "15+ năm kinh nghiệm",
      image: "assets/images/doctors/bsphamdu.png",
      summary: "Bác sĩ Nội trú, Phó trưởng khoa Ngoại Thần kinh – Bệnh viện K. Bằng chuyên khoa sâu Phẫu thuật Thần kinh tại Cộng hòa Pháp và đào tạo chuyên sâu tại Bệnh viện Nhi Alabama (Hoa Kỳ).",
      highlights: [
        "Phó trưởng khoa Ngoại Thần kinh – Bệnh viện K",
        "Bằng chuyên khoa sâu về Phẫu thuật Thần kinh tại Cộng hòa Pháp",
        "Đào tạo chuyên sâu tại Bệnh viện Nhi Alabama – Hoa Kỳ",
        "Bác sĩ Nội trú chuyên ngành Ngoại khoa"
      ],
      services: [
        { title: "Bệnh lý về não bộ", desc: "Chẩn đoán và phẫu thuật u não, dị tật não, di chứng tai biến mạch máu não." },
        { title: "Bệnh lý tủy sống – cột sống", desc: "Điều trị u tủy, u cột sống, u dây thần kinh, thoát vị đĩa đệm, thoái hóa cột sống, xẹp đốt sống." },
        { title: "Các bệnh lý ung bướu & khối u", desc: "Tư vấn mổ nội soi, xạ trị, điều trị đích cho u tuyến giáp, u vùng đầu cổ, u phổi, u vú, u da đầu và u xương." },
        { title: "Điều trị đau cột sống hiện đại", desc: "Tiêm phong bế thần kinh, điều trị viêm điểm bám gân, viêm khớp và diện khớp." }
      ],
      schedule: "08:00 – 11:00 & 14:00 – 17:00 (Thứ 2 – Thứ 7)",
      faq: [
        { q: "Khi nào cần khám chuyên khoa Ngoại Thần kinh với ThS.BS Phạm Gia Dự?", a: "Bạn nên thăm khám sớm khi có triệu chứng đau đầu kéo dài bất thường, yếu tê tay chân, đau cột sống lan xuống chân do thoát vị đĩa đệm hoặc khi phát hiện khối u não, u tủy, u tuyến giáp qua phim chụp CT/MRI." }
      ]
    },
    {
      slug: "bs-nguyen-van-linh",
      name: "ThS.BSNT Nguyễn Văn Linh",
      degree: "Thạc sĩ, Bác sĩ Nội trú",
      role: "Bác sĩ Điều trị – Phẫu thuật Thần kinh & Ung bướu",
      hospital: "Bệnh viện K Trung ương",
      specialty: "Thần kinh, Cơ Xương Khớp & Ung bướu",
      specialtyKey: "than-kinh",
      experience: "12+ năm kinh nghiệm",
      image: "assets/images/doctors/bsnguyenlinh.png",
      summary: "Bác sĩ Nội trú chuyên ngành Ngoại khoa, công tác tại Bệnh viện K, đào tạo chuyên sâu tại Bệnh viện Alabama (Hoa Kỳ). Chuyên sâu về U não, Cột sống, Cơ xương khớp và kỹ thuật đốt sóng cao tần RFA.",
      highlights: [
        "Bác sĩ điều trị tại Bệnh viện K Trung ương",
        "Đào tạo chuyên sâu tại Bệnh viện Alabama, Hoa Kỳ",
        "Bác sĩ Nội trú chuyên ngành Ngoại khoa",
        "Chuyên gia ứng dụng kỹ thuật ít xâm lấn RFA trong điều trị thoát vị đĩa đệm & đau cột sống"
      ],
      services: [
        { title: "Bệnh lý Não bộ", desc: "Phẫu thuật và điều trị u màng não, u não, dị tật mạch máu não và di chứng tai biến." },
        { title: "Bệnh lý Cột sống & RFA", desc: "Điều trị thoát vị đĩa đệm L4-L5, xẹp đốt sống, u cột sống bằng kỹ thuật ít xâm lấn, sóng cao tần RFA." },
        { title: "U Đầu Mặt Cổ & Tuyến giáp", desc: "Tư vấn và điều trị u tuyến giáp, u vú, khối u vùng đầu cổ, u da và xương." },
        { title: "Bệnh lý Cơ Xương Khớp", desc: "Viêm khớp gối, viêm khớp vai, viêm điểm bám gân, viêm diện khớp cột sống." }
      ],
      schedule: "Thứ 2 – Thứ 7 (Tư vấn sơ bộ & đặt lịch thăm khám chuyên sâu)",
      faq: [
        { q: "Quy trình thăm khám với ThS.BSNT Nguyễn Văn Linh gồm mấy bước?", a: "Gồm 4 bước chuẩn hóa: (1) Đặt lịch & tư vấn sơ bộ → (2) Thăm khám chuyên sâu & chỉ định MRI/CT/Sinh thiết nếu cần → (3) Hội chẩn & lên phác đồ cá nhân hóa → (4) Điều trị kỹ thuật cao & theo dõi phục hồi." }
      ]
    },
    {
      slug: "bs-pham-duc-thinh",
      name: "BSCK I Phạm Đức Thịnh",
      degree: "Bác sĩ Chuyên khoa I",
      role: "Bác sĩ Chuyên khoa I Ngoại khoa & Ung bướu",
      hospital: "Bệnh viện K Trung ương",
      specialty: "Ung bướu & Ngoại khoa",
      specialtyKey: "ung-buou",
      experience: "10+ năm kinh nghiệm • 3.000+ ca phẫu thuật",
      image: "assets/images/doctors/bsphamthinh.png",
      summary: "BSCK I chuyên ngành Ngoại khoa tại Bệnh viện K với hơn 10 năm kinh nghiệm, hơn 3.000 ca phẫu thuật và 98% tỷ lệ bệnh nhân hài lòng.",
      highlights: [
        "Bác sĩ Chuyên khoa I chuyên ngành Ngoại khoa – Bệnh viện K",
        "Hơn 10 năm kinh nghiệm lâm sàng và hơn 3.000 ca phẫu thuật",
        "Tỷ lệ bệnh nhân hài lòng đạt 98%",
        "Ứng dụng kỹ thuật điều trị hiện đại: Tiêm phong bế, RFA, mổ nội soi, xạ trị và điều trị đích"
      ],
      services: [
        { title: "Ung bướu thường gặp", desc: "Tư vấn, chẩn đoán và điều trị u tuyến giáp, u vùng đầu cổ, u vú, khối u da và u xương." },
        { title: "Bệnh lý Não bộ & Cột sống", desc: "U não, u cột sống, thoát vị đĩa đệm, xẹp đốt sống, thoái hóa cột sống." },
        { title: "Cơ xương khớp & Đau cột sống", desc: "Viêm khớp gối, khớp vai, viêm điểm bám gân, viêm khớp cùng chậu." }
      ],
      schedule: "Thứ 2 – Thứ 7 (08:00 – 17:00)",
      faq: [
        { q: "BSCK I Phạm Đức Thịnh có tư vấn điều trị u tuyến giáp và u vú không?", a: "Có. Bác sĩ trực tiếp tư vấn chẩn đoán sớm và lựa chọn phác đồ phù hợp từ theo dõi định kỳ, can thiệp ít xâm lấn đến phẫu thuật nội soi." }
      ]
    },
    {
      slug: "bs-pham-thi-bich-dao",
      name: "PGS.TS.BS Phạm Thị Bích Đào",
      degree: "Phó Giáo sư, Tiến sĩ, Bác sĩ",
      role: "Trưởng khoa Khám bệnh theo yêu cầu • Giảng viên cao cấp",
      hospital: "Bệnh viện Đại học Y Hà Nội",
      specialty: "Tai - Mũi - Họng",
      specialtyKey: "tai-mui-hong",
      experience: "26+ năm kinh nghiệm",
      image: "assets/images/doctors/bsdao2.png",
      summary: "Phó Giáo sư, Tiến sĩ, Giảng viên cao cấp Đại học Y Hà Nội, Trưởng khoa Khám bệnh theo yêu cầu Bệnh viện Đại học Y Hà Nội. Chuyên gia hàng đầu về rối loạn giọng nói, khàn tiếng, ù tai, chóng mặt và viêm mũi xoang.",
      highlights: [
        "Trưởng khoa Khám bệnh theo yêu cầu – Bệnh viện Đại học Y Hà Nội",
        "Giảng viên cao cấp – Trường Đại học Y Hà Nội",
        "Hơn 26 năm kinh nghiệm lâm sàng chuyên ngành Tai – Mũi – Họng",
        "Chuyên gia hàng đầu về rối loạn giọng nói, thanh quản và tác giả công thức Xịt mũi Bích Đào"
      ],
      services: [
        { title: "Khàn tiếng kéo dài & Rối loạn giọng nói", desc: "Chẩn đoán nội soi thanh quản phát hiện sớm polyp, hạt xơ dây thanh, u nang thanh quản cho giáo viên, ca sĩ và người bệnh." },
        { title: "Ù tai & Chóng mặt", desc: "Tìm nguyên nhân tiền đình, tai trong và xây dựng phác đồ lấy lại thăng bằng." },
        { title: "Viêm mũi xoang mạn tính", desc: "Điều trị dứt điểm nghẹt mũi, chảy dịch, đau nhức vùng mặt và hướng dẫn chăm sóc mũi xoang khoa học tại nhà." }
      ],
      schedule: "Khung giờ tư vấn linh hoạt: 17:00 – 20:00 (Đặt lịch trước qua ATSCARE)",
      faq: [
        { q: "Khàn tiếng kéo dài bao lâu thì cần đi khám PGS.TS.BS Phạm Thị Bích Đào?", a: "Khàn tiếng kéo dài trên 2 tuần có thể là dấu hiệu của các bệnh lý thanh quản như hạt xơ, polyp, u nang hoặc tổn thương ác tính giai đoạn sớm. Bạn nên nội soi thanh quản sớm để chẩn đoán chính xác." },
        { q: "Buổi tư vấn sơ bộ đầu tiên qua ATSCARE có mất phí không?", a: "Buổi tư vấn định hướng sơ bộ đầu tiên qua nền tảng ATSCARE là hoàn toàn miễn phí." }
      ],
      relatedLink: "bac-si-pham-thi-bich-dao.html"
    },
    {
      slug: "bs-tran-viet-anh",
      name: "ThS.BS Trần Việt Anh",
      degree: "Thạc sĩ, Bác sĩ",
      role: "Bác sĩ Chuyên khoa Tim mạch",
      hospital: "Bệnh viện Bạch Mai – Hà Nội",
      specialty: "Tim mạch",
      specialtyKey: "tim-mach",
      experience: "15+ năm kinh nghiệm • 5.000+ bệnh nhân",
      image: "assets/images/doctors/bsvietanh1.png",
      summary: "Bác sĩ chuyên khoa Tim mạch tại Bệnh viện Bạch Mai với hơn 15 năm kinh nghiệm, chuyên điều trị suy tim, rối loạn nhịp tim, bệnh mạch vành, tăng huyết áp và bệnh tim bẩm sinh.",
      highlights: [
        "Công tác tại Bệnh viện Bạch Mai – Hà Nội",
        "Hơn 15 năm kinh nghiệm điều trị bệnh lý Tim mạch phức tạp",
        "Hơn 5.000 bệnh nhân tin tưởng với tỷ lệ hài lòng 98%",
        "Ứng dụng siêu âm tim mạch 4D và can thiệp nội mạch hiện đại"
      ],
      services: [
        { title: "Điều trị Suy tim & Bệnh lý cơ tim", desc: "Phác đồ chuẩn quốc tế, theo dõi chặt chẽ giúp phục hồi chức năng tim." },
        { title: "Bệnh mạch vành & Rối loạn nhịp tim", desc: "Can thiệp mạch vành, tư vấn đặt stent, điều trị loạn nhịp bằng thuốc và thiết bị." },
        { title: "Siêu âm tim, mạch máu 4D", desc: "Chẩn đoán chính xác, phát hiện sớm bất thường van tim và tim bẩm sinh." },
        { title: "Kiểm soát Tăng huyết áp & Tiểu đường", desc: "Phác đồ cá nhân hóa ngăn ngừa biến chứng đột quỵ, nhồi máu cơ tim." }
      ],
      schedule: "Sáng (07:00 – 11:30) • Chiều (13:30 – 17:00) • Hỗ trợ tư vấn ưu tiên",
      faq: [
        { q: "Khi nào cần đặt lịch khám chuyên khoa Tim mạch gấp?", a: "Khi xuất hiện đau tức ngực, khó thở khi gắng sức, hồi hộp đánh trống ngực, huyết áp dao động cao hoặc tiền sử gia đình có bệnh mạch vành." }
      ]
    },
    {
      slug: "bs-nguyen-ngoc-cuong",
      name: "TS.BS Nguyễn Ngọc Cương",
      degree: "Tiến sĩ, Bác sĩ",
      role: "Chuyên gia Can thiệp Suy tĩnh mạch & Tuyến giáp",
      hospital: "Bệnh viện Đại học Y Hà Nội",
      specialty: "Suy tĩnh mạch & Tuyến giáp",
      specialtyKey: "noi-tiet",
      experience: "15+ năm kinh nghiệm",
      image: "assets/images/doctors/bsngoccuong1.png",
      summary: "Tiến sĩ, Bác sĩ tại Bệnh viện Đại học Y Hà Nội với hơn 15 năm kinh nghiệm. Chuyên gia hàng đầu ứng dụng đốt sóng cao tần (RFA) điều trị nhân tuyến giáp và suy giãn tĩnh mạch không cần phẫu thuật mở.",
      highlights: [
        "Công tác tại Bệnh viện Đại học Y Hà Nội",
        "Hơn 15 năm kinh nghiệm chuyên sâu về Tuyến giáp & Tim mạch – Tĩnh mạch",
        "Tiên phong ứng dụng đốt sóng cao tần (RFA) điều trị u nhân tuyến giáp không sẹo",
        "Chẩn đoán, theo dõi và điều trị toàn diện cường giáp, suy giáp, tăng huyết áp"
      ],
      services: [
        { title: "Điều trị Tuyến giáp bằng đốt sóng cao tần (RFA)", desc: "Tiêu diệt u nhân tuyến giáp lành tính không cần mổ mở, không để lại sẹo cổ, bảo tồn chức năng tuyến giáp." },
        { title: "Cường giáp, Suy giáp & Nhân tuyến giáp", desc: "Siêu âm phân loại TIRADS, chọc hút tế bào FNA và tư vấn phác đồ tối ưu." },
        { title: "Suy giãn tĩnh mạch & Tim mạch", desc: "Đốt sóng cao tần điều trị suy tĩnh mạch, kiểm soát rối loạn nhịp và tăng huyết áp." }
      ],
      schedule: "Thứ 7 & Chủ nhật (08:00 – 17:00) – Đặt lịch trước để được ưu tiên",
      faq: [
        { q: "Đốt sóng cao tần (RFA) tuyến giáp có phải nằm viện không?", a: "Thủ thuật RFA thực hiện dưới gây tê tại chỗ trong khoảng 30 phút, bệnh nhân tỉnh táo hoàn toàn và có thể về nhà trong ngày." }
      ]
    },
    {
      slug: "bs-nguyen-van-duy",
      name: "ThS.BS Nguyễn Văn Duy",
      degree: "Thạc sĩ, Bác sĩ",
      role: "Bác sĩ Chuyên khoa Nội tiết & Cơ xương khớp",
      hospital: "Bệnh viện Quân y 103 – Hà Nội",
      specialty: "Nội tiết & Cơ xương khớp",
      specialtyKey: "noi-tiet",
      experience: "15+ năm kinh nghiệm",
      image: "assets/images/doctors/bsvanduy1.png",
      summary: "Thạc sĩ, Bác sĩ công tác tại Bệnh viện Quân y 103 với hơn 15 năm kinh nghiệm điều trị viêm khớp, thoái hóa khớp, đái tháo đường, Basedow và can thiệp tiêm nội khớp dưới hướng dẫn siêu âm.",
      highlights: [
        "Công tác tại Bệnh viện Quân y 103 – Hà Nội",
        "Hơn 15 năm kinh nghiệm chuyên sâu Nội tiết & Cơ xương khớp",
        "Thành thạo kỹ thuật siêu âm can thiệp, tiêm nội khớp chính xác cao",
        "Điều trị toàn diện từ nội khoa đến giảm đau can thiệp không phẫu thuật"
      ],
      services: [
        { title: "Bệnh lý Cơ xương khớp & Thoái hóa", desc: "Viêm khớp, thoái hóa khớp gối, loãng xương, gai đôi cột sống, đau mỏi cổ vai gáy." },
        { title: "Can thiệp nội khớp & Tiêm giảm đau dưới siêu âm", desc: "Tiêm nội khớp, tiêm điểm bám gân, phong bế thần kinh và chọc hút nang tuyến giáp chính xác dưới hướng dẫn siêu âm." },
        { title: "Bệnh lý Nội tiết & Chuyển hóa", desc: "Quản lý đái tháo đường, tăng huyết áp, bệnh Basedow, rối loạn mỡ máu." }
      ],
      schedule: "Thứ 2 – Thứ 7 (08:00 – 17:00) tại Hà Nội",
      faq: [
        { q: "Tiêm nội khớp dưới hướng dẫn siêu âm có ưu điểm gì?", a: "Siêu âm giúp bác sĩ quan sát trực tiếp đầu kim đi đúng ổ khớp hoặc điểm viêm, tránh tổn thương mạch máu – thần kinh và nâng cao hiệu quả giảm đau rõ rệt." }
      ]
    },
    {
      slug: "bs-vu-hong-anh",
      name: "TS.BS Vũ Hồng Anh",
      degree: "Tiến sĩ, Bác sĩ",
      role: "Trưởng khoa Nội Tiêu hóa & Nội soi",
      hospital: "Bệnh viện Tuyến Trung ương",
      specialty: "Nội Tiêu hóa & Nội soi",
      specialtyKey: "tieu-hoa",
      experience: "30 năm kinh nghiệm",
      image: "assets/images/doctors/bsvuhonganh.png",
      summary: "Tiến sĩ, Bác sĩ Trưởng khoa với 30 năm kinh nghiệm. Chuyên gia hàng đầu về nội soi tiêu hóa, siêu âm nội soi (EUS) và điều trị các bệnh lý dạ dày, đại tràng, gan mật tụy.",
      highlights: [
        "30 năm kinh nghiệm lâm sàng và quản lý Trưởng khoa Tiêu hóa",
        "Chuyên gia hàng đầu về nội soi tiêu hóa chẩn đoán và can thiệp",
        "Chuyên sâu về siêu âm nội soi (EUS) phát hiện sớm tổn thương dạ dày – tụy – mật",
        "Điều trị hiệu quả các bệnh lý dạ dày, đại tràng, gan mật mạn tính"
      ],
      services: [
        { title: "Nội soi & Siêu âm nội soi tiêu hóa", desc: "Nội soi dạ dày – đại tràng êm ái, phát hiện sớm polyp và tầm soát ung thư đường tiêu hóa." },
        { title: "Điều trị bệnh lý Dạ dày – Đại tràng", desc: "Viêm loét dạ dày HP, trào ngược GERD, hội chứng ruột kích thích, viêm đại tràng mạn." },
        { title: "Bệnh lý Gan – Mật – Tụy", desc: "Chẩn đoán và quản lý gan nhiễm mỡ, viêm gan, sỏi mật và rối loạn tiêu hóa phức tạp." }
      ],
      schedule: "Thứ 2 – Thứ 7 (Liên hệ Hotline 0987.509.768 để sắp lịch khám)",
      faq: [
        { q: "Những ai nên tầm soát nội soi tiêu hóa sớm?", a: "Người trên 40 tuổi, người có biểu hiện đau thượng vị kéo dài, nuốt nghẹn, rối loạn đại tiện, sụt cân không rõ nguyên nhân hoặc có người thân từng mắc ung thư đường tiêu hóa." }
      ]
    }
  ],

  /* Offline-capable Medical Lookup Knowledge Base (Based on real atscare.com services) */
  lookupTopics: [
    {
      keywords: ["u xơ", "tiền liệt tuyến", "tiểu đêm", "rezum", "tiểu khó", "bph", "nam khoa", "tiết niệu"],
      title: "Định hướng: Phì đại lành tính Tuyến tiền liệt (BPH) & Tiết niệu",
      badge: "Nam học & Tiết niệu",
      summary: "Tiểu đêm nhiều lần, dòng tiểu yếu, tiểu ngập ngừng ở nam giới trung và cao tuổi là dấu hiệu điển hình của U phì đại tuyến tiền liệt (BPH). Hiện nay, liệu pháp hơi nước Rezum (USA) cho phép điều trị ngoại trú không cần phẫu thuật mở và bảo tồn chức năng sinh lý.",
      recommendations: [
        "Theo dõi tần suất đi tiểu ban đêm và thực hiện siêu âm tuyến tiền liệt + xét nghiệm PSA định kỳ.",
        "Hạn chế uống nhiều nước/cà phê/rượu bia sau 19:00 và không nhịn tiểu quá lâu.",
        "Tham vấn chuyên gia về Liệu pháp hơi nước Rezum (được FDA & AUA công nhận)."
      ],
      doctorName: "TS.BS Nguyễn Đình Liên (Trưởng khoa Bệnh viện E)",
      doctorUrl: "bac-si-chi-tiet.html?slug=bs-nguyen-dinh-lien",
      serviceUrl: "dich-vu-rezum.html",
      serviceLabel: "Xem chi tiết Công nghệ Rezum"
    },
    {
      keywords: ["khớp gối", "đau khớp", "cột sống", "thoát vị", "đau lưng", "cổ vai gáy", "xương khớp", "rfa"],
      title: "Định hướng: Bệnh lý Cơ Xương Khớp & Cột sống",
      badge: "Cơ Xương Khớp & Thần kinh",
      summary: "Đau khớp gối, đau lưng lan xuống chân hoặc tê bì tay chân thường liên quan đến thoái hóa khớp, viêm điểm bám gân hoặc thoát vị đĩa đệm chèn ép rễ thần kinh. Chẩn đoán chính xác bằng MRI/siêu âm khớp giúp lựa chọn điều trị bảo tồn, tiêm nội khớp dưới siêu âm hoặc kỹ thuật sóng cao tần RFA ít xâm lấn.",
      recommendations: [
        "Tránh mang vác nặng hoặc tự ý dùng thuốc giảm đau chứa corticoid kéo dài.",
        "Chụp cộng hưởng từ (MRI) cột sống hoặc siêu âm khớp khi đau kéo dài trên 2 tuần hoặc kèm tê yếu chi.",
        "Thăm khám chuyên khoa Thần kinh cột sống hoặc Nội tiết – Cơ xương khớp."
      ],
      doctorName: "ThS.BSNT Nguyễn Văn Linh (BV K) / ThS.BS Nguyễn Văn Duy (BV 103)",
      doctorUrl: "bac-si-chi-tiet.html?slug=bs-nguyen-van-linh",
      serviceUrl: "dich-vu.html",
      serviceLabel: "Xem dịch vụ Cột sống & Xương khớp"
    },
    {
      keywords: ["xét nghiệm", "máu", "tổng quát", "tầm soát", "mỡ máu", "đường huyết", "tại nhà"],
      title: "Định hướng: Xét nghiệm máu & Tầm soát sức khỏe tại nhà",
      badge: "Xét nghiệm chuẩn viện T.Ư",
      summary: "Xét nghiệm máu định kỳ 6–12 tháng/lần giúp phát hiện sớm rối loạn đường huyết, mỡ máu, men gan, chức năng thận và các dấu ấn tầm soát ung thư. Dịch vụ lấy mẫu tại nhà ATSCARE có kết quả trong 24 giờ và được bác sĩ chuyên khoa tư vấn 1-1.",
      recommendations: [
        "Nhịn ăn sáng từ 8–10 tiếng trước khi lấy mẫu xét nghiệm đường huyết và bộ mỡ máu (chỉ uống nước lọc).",
        "Lựa chọn gói phù hợp: Gói Tổng Quát, Gói Tầm Soát Ung Thư hoặc Gói Theo Dõi Bệnh Lý Nền.",
        "Nhận kết quả bảo mật qua Zalo/Email và nghe bác sĩ giải thích từng chỉ số."
      ],
      doctorName: "Đội ngũ Bác sĩ chuyên khoa ATSCARE",
      doctorUrl: "bac-si.html",
      serviceUrl: "dich-vu-xet-nghiem-tai-nha.html",
      serviceLabel: "Đặt lịch Xét nghiệm tại nhà"
    },
    {
      keywords: ["xoang", "mũi", "xịt mũi", "bích đào", "khàn tiếng", "ù tai", "chóng mặt", "họng", "tai mũi họng"],
      title: "Định hướng: Bệnh lý Tai – Mũi – Họng & Viêm mũi xoang",
      badge: "Tai – Mũi – Họng",
      summary: "Nghẹt mũi kéo dài, chảy dịch mũi sau, đau nhức vùng mặt hoặc khàn tiếng trên 2 tuần là dấu hiệu cần được chuyên gia Tai Mũi Họng đánh giá qua nội soi. Với viêm mũi xoang nhẹ và chăm sóc hàng ngày, vệ sinh mũi đúng cách bằng dung dịch nước muối biển sâu & thảo dược giúp thông thoáng đường thở an toàn.",
      recommendations: [
        "Nếu khàn tiếng kéo dài trên 2 tuần hoặc ù tai chóng mặt đột ngột, cần nội soi thanh quản/tai mũi họng sớm.",
        "Vệ sinh mũi bằng Xịt mũi Bích Đào Nasal Spray (nước muối biển sâu & chiết xuất thảo dược) theo hướng dẫn chuyên gia.",
        "Tránh khói bụi, điều hòa quá lạnh và uống đủ nước ấm."
      ],
      doctorName: "PGS.TS.BS Phạm Thị Bích Đào (BV Đại học Y Hà Nội)",
      doctorUrl: "bac-si-pham-thi-bich-dao.html",
      serviceUrl: "san-pham-xit-mui-bich-dao.html",
      serviceLabel: "Xem Xịt mũi Bích Đào & Tự đánh giá"
    },
    {
      keywords: ["tim", "huyết áp", "nhịp tim", "đau ngực", "mạch vành", "suy tim", "tuyến giáp"],
      title: "Định hướng: Chuyên khoa Tim mạch & Tuyến giáp",
      badge: "Tim mạch & Nội tiết",
      summary: "Tăng huyết áp, rối loạn nhịp tim hoặc nhân tuyến giáp thường diễn tiến âm thầm. Theo dõi huyết áp tại nhà bằng máy đo chuẩn (Omron) kết hợp siêu âm tim 4D / siêu âm tuyến giáp định kỳ giúp phòng ngừa đột quỵ và can thiệp kịp thời.",
      recommendations: [
        "Đo huyết áp 2 lần/ngày vào buổi sáng và tối, ghi chép chỉ số mang theo khi khám.",
        "Không tự ý ngưng thuốc huyết áp hoặc thuốc tim mạch khi thấy chỉ số tạm ổn.",
        "Nếu có đau thắt ngực dữ dội hoặc khó thở cấp, hãy đến cơ sở cấp cứu gần nhất ngay lập tức."
      ],
      doctorName: "ThS.BS Trần Việt Anh (BV Bạch Mai) / TS.BS Nguyễn Ngọc Cương (BV ĐH Y HN)",
      doctorUrl: "bac-si-chi-tiet.html?slug=bs-tran-viet-anh",
      serviceUrl: "san-pham.html",
      serviceLabel: "Xem thiết bị đo huyết áp & Bác sĩ Tim mạch"
    },
    {
      keywords: ["dạ dày", "đại tràng", "tiêu hóa", "đau bụng", "nhi", "răng", "răng khôn", "nha khoa"],
      title: "Định hướng: Tiêu hóa, Nhi khoa & Nha khoa Chuyên sâu",
      badge: "Phòng khám Đối tác Uy tín",
      summary: "ATSCARE kết nối trực tiếp hệ thống phòng khám chuyên khoa uy tín với bác sĩ tuyến Trung ương: Phòng khám Liên Thành (Ba Vì – Tiêu hóa, Nhi, Tổng quát với BS Viện 108 & Xanh Pôn) và Nha khoa Quốc tế Hạnh Phúc H2 (746 Kim Giang – Nhổ răng khôn Piezotome, Conebeam CT 3D).",
      recommendations: [
        "Đặt lịch khám online qua ATSCARE để được giảm ngay 20% phí khám tại Phòng khám Liên Thành hoặc ưu đãi sinh viên tại Nha khoa Hạnh Phúc H2.",
        "Tầm soát nội soi tiêu hóa khi có dấu hiệu nuốt nghẹn, đầy bụng kéo dài, rối loạn đại tiện."
      ],
      doctorName: "TS.BS Vũ Hồng Anh & Hệ thống Phòng khám ATSCARE",
      doctorUrl: "phong-kham.html",
      serviceUrl: "phong-kham.html",
      serviceLabel: "Xem hệ thống Phòng khám đối tác"
    }
  ]
};
