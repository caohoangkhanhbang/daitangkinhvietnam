
const tamTangKinh = [
    {
        name: "Trường bộ kinh",
        url: "./khotang/DaiTangKinhNikaya/1. Trường bộ kinh.pdf"
    },
    {
        name: "Trung bộ kinh",
        url: "./khotang/DaiTangKinhNikaya/2. Trung bộ kinh.pdf"
    },
    {
        name: "Tương ưng bộ kinh",
        url: "./khotang/DaiTangKinhNikaya/3. Tương ưng bộ kinh.pdf"
    },
    {
        name: "Tăng chi bộ kinh",
        url: "./khotang/DaiTangKinhNikaya/4. Tăng chi bộ kinh.pdf"
    },
    {
        name: "Tiểu bộ kinh - Tập 1",
        url: "./khotang/DaiTangKinhNikaya/Tiểu bộ kinh/5. Tiểu bộ kinh - Tập 1.pdf"
    },
    {
        name: "Tiểu bộ kinh - Tập 2",
        url: "./khotang/DaiTangKinhNikaya/Tiểu bộ kinh/5. Tiểu bộ kinh - Tập 2.pdf"
    },
    {
        name: "Tiểu bộ kinh - Tập 3",
        url: "./khotang/DaiTangKinhNikaya/Tiểu bộ kinh/5. Tiểu bộ kinh - Tập 3.pdf"
    },
    {
        name: "Tiểu bộ kinh - Tập 4",
        url: "./khotang/DaiTangKinhNikaya/Tiểu bộ kinh/5. Tiểu bộ kinh - Tập 4.pdf"
    },
    {
        name: "Tiểu bộ kinh - Tập 5",
        url: "./khotang/DaiTangKinhNikaya/Tiểu bộ kinh/5. Tiểu bộ kinh - Tập 5.pdf"
    },
    {
        name: "Tiểu bộ kinh - Tập 6",
        url: "./khotang/DaiTangKinhNikaya/Tiểu bộ kinh/5. Tiểu bộ kinh - Tập 6.pdf"
    },
    {
        name: "Tiểu bộ kinh - Tập 7",
        url: "./khotang/DaiTangKinhNikaya/Tiểu bộ kinh/5. Tiểu bộ kinh - Tập 7.pdf"
    },
    {
        name: "Tiểu bộ kinh - Tập 8",
        url: "./khotang/DaiTangKinhNikaya/Tiểu bộ kinh/5. Tiểu bộ kinh - Tập 8.pdf"
    },
    {
        name: "Tiểu bộ kinh - Tập 9",
        url: "./khotang/DaiTangKinhNikaya/Tiểu bộ kinh/5. Tiểu bộ kinh - Tập 9.pdf"
    },
    {
        name: "Tiểu bộ kinh - Tập 10",
        url: "./khotang/DaiTangKinhNikaya/Tiểu bộ kinh/5. Tiểu bộ kinh - Tập 10.pdf"
    },
]

let kinh = '<br/>';
const taive = document.querySelector('.khong-gian-tai-xuong');
tamTangKinh.forEach(element => {
    kinh += `<div class="nut-tai-xuong l-3 m-4 c-12">
        <a class="tai-ve" href="${element.url}" download="${element.name}">Tải
            xuống pdf ${element.name}
            <img class="anh-tai-ve" src="./khotang/hinhanh/commission-compl.webp" alt="">
        </a>
    </div>`
});

taive.innerHTML = kinh