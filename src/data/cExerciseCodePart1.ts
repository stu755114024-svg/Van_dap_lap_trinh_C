export const C_EXERCISE_CODE_PART1: Record<string, string> = {
  'c-kdl-de1-l1': `#include <stdio.h>

int main() {
    float r;
    printf("Nhap ban kinh r: ");
    scanf("%f", &r);

    printf("Ban kinh vua nhap: %.2f\\n", r);
    return 0;
}`,

  'c-kdl-de1-l2': `#include <stdio.h>
#define PI 3.14159

int main() {
    float r, C, S;
    printf("Nhap ban kinh r: ");
    scanf("%f", &r);

    C = 2 * PI * r;
    S = PI * r * r;

    printf("Chu vi C = %.2f\\n", C);
    printf("Dien tich S = %.2f\\n", S);
    return 0;
}`,

  'c-kdl-de1-l3': `#include <stdio.h>
#define PI 3.14159265358979

int main() {
    float rf;
    double rd, Sf, Sd;

    printf("Nhap ban kinh r: ");
    scanf("%f", &rf);
    if (rf <= 0) {
        printf("Ban kinh khong hop le!\\n");
        return 1;
    }

    rd = rf;
    Sf = PI * rf * rf;
    Sd = PI * rd * rd;

    printf("Dien tich (float)  = %.10f\\n", Sf);
    printf("Dien tich (double) = %.10f\\n", Sd);
    return 0;
}`,

  'c-kdl-de2-l1': `#include <stdio.h>

int main() {
    int soDien;
    printf("Nhap so kWh tieu thu: ");
    scanf("%d", &soDien);

    printf("Chi so dien vua nhap: %d kWh\\n", soDien);
    return 0;
}`,

  'c-kdl-de2-l2': `#include <stdio.h>

int main() {
    int soDien;
    double tongTien;

    printf("Nhap so kWh tieu thu: ");
    scanf("%d", &soDien);

    if (soDien <= 100) {
        tongTien = soDien * 1678.0;
    } else {
        tongTien = 100 * 1678.0 + (soDien - 100) * 2074.0;
    }

    printf("Tong tien dien: %.0f dong\\n", tongTien);
    return 0;
}`,

  'c-kdl-de2-l3': `#include <stdio.h>

int main() {
    long soDien;
    double tongTien;

    printf("Nhap so kWh tieu thu: ");
    scanf("%ld", &soDien);

    if (soDien < 0) {
        printf("So dien khong hop le!\\n");
        return 1;
    }

    if (soDien <= 100) {
        tongTien = soDien * 1678.0;
    } else {
        tongTien = 100 * 1678.0 + (soDien - 100) * 2074.0;
    }

    printf("Tong tien dien: %.0f dong\\n", tongTien);
    return 0;
}`,

  'c-kdl-de3-l1': `#include <stdio.h>

int main() {
    float doC;
    printf("Nhap nhiet do (do C): ");
    scanf("%f", &doC);

    printf("Nhiet do vua nhap: %.2f do C\\n", doC);
    return 0;
}`,

  'c-kdl-de3-l2': `#include <stdio.h>

int main() {
    float doC, doF;
    printf("Nhap nhiet do (do C): ");
    scanf("%f", &doC);

    doF = doC * 9.0 / 5.0 + 32;

    printf("%.2f do C = %.2f do F\\n", doC, doF);
    return 0;
}`,

  'c-kdl-de3-l3': `#include <stdio.h>

int main() {
    float doC, doF_sai, doF_dung;
    printf("Nhap nhiet do (do C): ");
    scanf("%f", &doC);

    doF_sai  = doC * (9 / 5) + 32;     // 9/5 = 1 (chia nguyen)
    doF_dung = doC * 9.0 / 5.0 + 32;   // 9.0/5.0 = 1.8 (ep kieu ngam dinh)

    printf("Ket qua sai  (9/5):     %.2f do F\\n", doF_sai);
    printf("Ket qua dung (9.0/5.0): %.2f do F\\n", doF_dung);
    return 0;
}`,

  'c-kdl-de5-l1': `#include <stdio.h>

int main() {
    float canNang, chieuCao;
    printf("Nhap can nang (kg): ");
    scanf("%f", &canNang);
    printf("Nhap chieu cao (m): ");
    scanf("%f", &chieuCao);

    printf("Can nang: %.2f kg - Chieu cao: %.2f m\\n", canNang, chieuCao);
    return 0;
}`,

  'c-kdl-de5-l2': `#include <stdio.h>

int main() {
    float canNang, chieuCao, bmi;
    printf("Nhap can nang (kg): ");
    scanf("%f", &canNang);
    printf("Nhap chieu cao (m): ");
    scanf("%f", &chieuCao);

    bmi = canNang / (chieuCao * chieuCao);

    printf("Chi so BMI = %.2f\\n", bmi);
    return 0;
}`,

  'c-kdl-de5-l3': `#include <stdio.h>

int main() {
    float canNang, chieuCao, bmi;
    printf("Nhap can nang (kg): ");
    scanf("%f", &canNang);
    printf("Nhap chieu cao (m): ");
    scanf("%f", &chieuCao);

    if (chieuCao <= 0 || canNang <= 0) {
        printf("Du lieu khong hop le (tranh chia cho 0)!\\n");
        return 1;
    }

    bmi = canNang / (chieuCao * chieuCao);
    printf("BMI = %.2f -> ", bmi);

    if (bmi < 18.5) {
        printf("Thieu can\\n");
    } else if (bmi < 25) {
        printf("Binh thuong\\n");
    } else if (bmi < 30) {
        printf("Thua can\\n");
    } else {
        printf("Beo phi\\n");
    }
    return 0;
}`,

  'c-kdl-de6-l1': `#include <stdio.h>

int main() {
    int soGio;
    float donGia;

    printf("Nhap so gio lam: ");
    scanf("%d", &soGio);
    printf("Nhap don gia moi gio: ");
    scanf("%f", &donGia);

    printf("So gio: %d - Don gia: %.2f\\n", soGio, donGia);
    return 0;
}`,

  'c-kdl-de6-l2': `#include <stdio.h>

int main() {
    int soGio;
    float donGia, luong;

    printf("Nhap so gio lam: ");
    scanf("%d", &soGio);
    printf("Nhap don gia moi gio: ");
    scanf("%f", &donGia);

    if (soGio <= 8) {
        luong = soGio * donGia;
    } else {
        luong = 8 * donGia + (soGio - 8) * donGia * 1.5;
    }

    printf("Tong luong: %.2f\\n", luong);
    return 0;
}`,

  'c-kdl-de6-l3': `#include <stdio.h>

int main() {
    int soGio;
    double donGia, luong;

    printf("Nhap so gio lam: ");
    scanf("%d", &soGio);
    printf("Nhap don gia moi gio: ");
    scanf("%lf", &donGia);

    if (soGio < 0 || donGia < 0) {
        printf("Du lieu khong hop le!\\n");
        return 1;
    }

    if (soGio <= 8) {
        luong = soGio * donGia;
    } else {
        luong = 8 * donGia + (soGio - 8) * donGia * 1.5;
    }

    printf("Tong luong (double): %.2f\\n", luong);
    return 0;
}`,

  'c-kdl-de7-l1': `#include <stdio.h>

int main() {
    long tongGiay;
    printf("Nhap tong so giay: ");
    scanf("%ld", &tongGiay);

    printf("Tong so giay vua nhap: %ld\\n", tongGiay);
    return 0;
}`,

  'c-kdl-de7-l2': `#include <stdio.h>

int main() {
    long tongGiay, gio, phut, giay;
    printf("Nhap tong so giay: ");
    scanf("%ld", &tongGiay);

    gio = tongGiay / 3600;
    phut = (tongGiay % 3600) / 60;
    giay = tongGiay % 60;

    printf("%ld gio : %ld phut : %ld giay\\n", gio, phut, giay);
    return 0;
}`,

  'c-kdl-de7-l3': `#include <stdio.h>

int main() {
    long long tongGiay, ngay, gio, phut, giay;
    printf("Nhap tong so giay: ");
    scanf("%lld", &tongGiay);

    if (tongGiay < 0) {
        printf("So giay khong hop le!\\n");
        return 1;
    }

    ngay = tongGiay / 86400;
    gio  = (tongGiay % 86400) / 3600;
    phut = (tongGiay % 3600) / 60;
    giay = tongGiay % 60;

    printf("%lld ngay, %lld gio : %lld phut : %lld giay\\n",
           ngay, gio, phut, giay);
    return 0;
}`,

  'c-kdl-de9-l1': `#include <stdio.h>

int main() {
    int n;
    printf("Nhap so nguyen n: ");
    scanf("%d", &n);

    if (n < 0) {
        printf("Khong tinh duoc giai thua so am!\\n");
        return 1;
    }

    printf("Gia tri n hop le: %d\\n", n);
    return 0;
}`,

  'c-kdl-de9-l2': `#include <stdio.h>

int main() {
    int n, i;
    long long giaiThua = 1;

    printf("Nhap so nguyen n >= 0: ");
    scanf("%d", &n);
    if (n < 0) {
        printf("Khong tinh duoc giai thua so am!\\n");
        return 1;
    }

    for (i = 1; i <= n; i++) {
        giaiThua = giaiThua * i;
    }

    printf("%d! = %lld\\n", n, giaiThua);
    return 0;
}`,

  'c-kdl-de9-l3': `#include <stdio.h>
#include <limits.h>

int main() {
    int n, i, tranSo = 0;
    long long giaiThua = 1;

    printf("Nhap so nguyen n >= 0: ");
    scanf("%d", &n);
    if (n < 0) {
        printf("Khong tinh duoc giai thua so am!\\n");
        return 1;
    }

    for (i = 1; i <= n; i++) {
        if (giaiThua > LLONG_MAX / i) {
            tranSo = 1;
            break;
        }
        giaiThua = giaiThua * i;
    }

    if (tranSo) {
        printf("Tran so long long tai n = %d (tu 21! vuot LLONG_MAX)!\\n", i);
    } else {
        printf("%d! = %lld\\n", n, giaiThua);
    }
    return 0;
}`,

  'c-kdl-de10-l1': `#include <stdio.h>

int main() {
    int n, i;
    double x[100];

    printf("Nhap so phan tu n: ");
    scanf("%d", &n);

    for (i = 0; i < n; i++) {
        printf("x[%d] = ", i);
        scanf("%lf", &x[i]);
    }

    printf("Da nhap xong %d so thuc.\\n", n);
    return 0;
}`,

  'c-kdl-de10-l2': `#include <stdio.h>

int main() {
    int n, i;
    double x[100], tong = 0, trungBinh;

    printf("Nhap so phan tu n: ");
    scanf("%d", &n);

    for (i = 0; i < n; i++) {
        printf("x[%d] = ", i);
        scanf("%lf", &x[i]);
        tong += x[i];
    }

    trungBinh = tong / n;
    printf("Tong = %.3f\\n", tong);
    printf("Trung binh cong = %.3f\\n", trungBinh);
    return 0;
}`,

  'c-kdl-de10-l3': `#include <stdio.h>

int main() {
    int n, i;
    double x[100], tong = 0, trungBinh, gtMax, gtMin;

    printf("Nhap so phan tu n (1..100): ");
    scanf("%d", &n);
    if (n <= 0 || n > 100) {
        printf("So phan tu khong hop le!\\n");
        return 1;
    }

    for (i = 0; i < n; i++) {
        printf("x[%d] = ", i);
        scanf("%lf", &x[i]);
        tong += x[i];
    }

    gtMax = gtMin = x[0];
    for (i = 1; i < n; i++) {
        if (x[i] > gtMax) gtMax = x[i];
        if (x[i] < gtMin) gtMin = x[i];
    }

    trungBinh = tong / n;
    printf("Tong = %.3f | TB = %.3f\\n", tong, trungBinh);
    printf("Max = %.3f | Min = %.3f\\n", gtMax, gtMin);
    return 0;
}`,

  'c-kdl-de11-l1': `#include <stdio.h>

int main() {
    int n;
    printf("Nhap so nguyen n: ");
    scanf("%d", &n);

    printf("So nguyen vua nhap: %d\\n", n);
    return 0;
}`,

  'c-kdl-de11-l2': `#include <stdio.h>

int main() {
    int n;
    printf("Nhap so nguyen n: ");
    scanf("%d", &n);

    if (n % 2 == 0) {
        printf("%d la so chan\\n", n);
    } else {
        printf("%d la so le\\n", n);
    }

    if (n > 0) {
        printf("%d la so duong\\n", n);
    } else if (n < 0) {
        printf("%d la so am\\n", n);
    } else {
        printf("n bang 0\\n");
    }
    return 0;
}`,

  'c-kdl-de11-l3': `#include <stdio.h>

int main() {
    int n, demChan = 0, demLe = 0;

    printf("Nhap lien tuc cac so nguyen (nhap 0 de dung):\\n");
    do {
        scanf("%d", &n);
        if (n != 0) {
            if (n % 2 == 0) {
                demChan++;
            } else {
                demLe++;
            }
        }
    } while (n != 0);

    printf("So luong so chan: %d\\n", demChan);
    printf("So luong so le:   %d\\n", demLe);
    return 0;
}`,

  'c-kdl-de13-l1': `#include <stdio.h>

int main() {
    double soTienGoc;
    float laiSuat;
    int soNam;

    printf("Nhap so tien goc: ");
    scanf("%lf", &soTienGoc);
    printf("Nhap lai suat (%%/nam): ");
    scanf("%f", &laiSuat);
    printf("Nhap so nam gui: ");
    scanf("%d", &soNam);

    printf("Goc: %.2f | Lai suat: %.2f%% | So nam: %d\\n",
           soTienGoc, laiSuat, soNam);
    return 0;
}`,

  'c-kdl-de13-l2': `#include <stdio.h>

int main() {
    double soTienGoc, soTienNhan;
    float laiSuat;
    int soNam;

    printf("Nhap so tien goc: ");
    scanf("%lf", &soTienGoc);
    printf("Nhap lai suat (%%/nam): ");
    scanf("%f", &laiSuat);
    printf("Nhap so nam gui: ");
    scanf("%d", &soNam);

    soTienNhan = soTienGoc + soTienGoc * laiSuat * soNam / 100.0;

    printf("Tong tien nhan (lai don): %.2f\\n", soTienNhan);
    return 0;
}`,

  'c-kdl-de13-l3': `#include <stdio.h>

int main() {
    double soTienGoc, tienLaiDon, tienLaiKep;
    float laiSuat;
    int soNam, i;

    printf("Nhap so tien goc: ");
    scanf("%lf", &soTienGoc);
    printf("Nhap lai suat (%%/nam): ");
    scanf("%f", &laiSuat);
    printf("Nhap so nam gui: ");
    scanf("%d", &soNam);

    if (soTienGoc < 0 || laiSuat < 0 || soNam < 0) {
        printf("Du lieu khong hop le!\\n");
        return 1;
    }

    tienLaiDon = soTienGoc + soTienGoc * laiSuat * soNam / 100.0;
    tienLaiKep = soTienGoc;
    for (i = 1; i <= soNam; i++) {
        tienLaiKep = tienLaiKep + tienLaiKep * laiSuat / 100.0;
    }

    printf("Lai don: %.2f\\n", tienLaiDon);
    printf("Lai kep: %.2f\\n", tienLaiKep);
    printf("Chenh lech: %.2f\\n", tienLaiKep - tienLaiDon);
    return 0;
}`,
};
