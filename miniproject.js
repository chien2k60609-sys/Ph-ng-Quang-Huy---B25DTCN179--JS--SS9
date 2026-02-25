let names = ["bánh mì", "bánh xèo", "mỳ cay", "bim bim", "bún"];
let prices = [15000, 20000, 55000, 5000, 35000];
let stocks = [10, 30, 100, 300, 25];

function sanphamcaocap() {
    let result = names.filter(function(name, index) {
        return prices[index] > 50000;
    });
    console.log(result);
}

function kiemdinh() {
    let hasOutOfStock = stocks.some(function(stock) {
        return stock === 0;
    });

    let allAbove100 = prices.every(function(price) {
        return price > 100;
    });

    console.log("=== KIỂM TRA DỮ LIỆU ===");
    console.log("Có sản phẩm hết hàng:", hasOutOfStock);
    console.log("Tất cả giá > 100:", allAbove100);
}

function tinhtong() {
    let total = prices.reduce(function(sum, price, index) {
        return sum + price * stocks[index];
    }, 0);

    console.log("TỔNG GIÁ TRỊ KHO:", total);
}

function giamgia() {
    prices = prices.map(function(price) {
        return price * 0.9;
    });

    console.log("Đã giảm giá 10%");
    console.log("Giá mới:", prices);
}

function tim() {
    let keyword = prompt("Nhập từ khóa:").toLowerCase();

    let result = names.filter(function(name) {
        return name.toLowerCase().includes(keyword);
    });
    console.log(result);
}

function baocao() {
    let report = names.map(function(name, index) {
        if (stocks[index] > 0) {
            return name + " - Còn hàng";
        } else {
            return name + " - Hết hàng";
        }
    });
    console.log(report);
}

let choice;
do {
    choice = +prompt(
        `===== QUẢN LÝ KHO HÀNG =====
1. Lọc sản phẩm cao cấp
2. Kiểm định trạng thái
3. Tính tổng giá trị kho
4. Giảm giá 10%
5. Tìm sản phẩm
6. Báo cáo tồn kho
7. Thoát`
    );

    switch (choice) {
        case 1:
            sanphamcaocap();
            break;
        case 2:
            kiemdinh();
            break;
        case 3:
            tinhtong();
            break;
        case 4:
            giamgia();
            break;
        case 5:
            tim();
            break;
        case 6:
            baocao();
            break;
        case 7:
            console.log("Thoát chương trình");
            break;
        default:
            console.log("Lựa chọn không hợp lệ");
    }

} while (choice != 7);