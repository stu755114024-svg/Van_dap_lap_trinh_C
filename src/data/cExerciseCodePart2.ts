export const C_EXERCISE_CODE_PART2: Record<string, string> = {
  'c-kdl-de14-l1': `#include <stdio.h>

int main() {
    double soTienVND;
    float tyGia;

    printf("Nhap so tien VND: ");
    scanf("%lf", &soTienVND);
    printf("Nhap ty gia (VND/USD): ");
    scanf("%f", &tyGia);

    printf("So tien: %.2f VND | Ty gia: %.2f\\n", soTienVND, tyGia);
    return 0;
}`,

  'c-kdl-de14-l2': `#include <stdio.h>

int main() {
    double soTienVND, soTienUSD;
    float tyGia;

    printf("Nhap so tien VND: ");
    scanf("%lf", &soTienVND);
    printf("Nhap ty gia (VND/USD): ");
    scanf("%f", &tyGia);

    if (tyGia <= 0) {
        printf("Ty gia khong hop le!\\n");
        return 1;
    }

    soTienUSD = soTienVND / tyGia;
    printf("Quy doi: %.2f USD\\n", soTienUSD);
    return 0;
}`,

  'c-kdl-de14-l3': `#include <stdio.h>

int main() {
    double soTienVND, soTienUSD, soTienUSD_nhap, soTienVND_duoc;
    float tyGia;

    printf("Nhap so tien VND: ");
    scanf("%lf", &soTienVND);
    printf("Nhap ty gia (VND/USD): ");
    scanf("%f", &tyGia);

    if (tyGia <= 0 || soTienVND < 0) {
        printf("Du lieu khong hop le!\\n");
        return 1;
    }

    soTienUSD = soTienVND / tyGia;
    printf("VND -> USD: %.2f USD\\n", soTienUSD);

    printf("Nhap so tien USD muon doi nguoc: ");
    scanf("%lf", &soTienUSD_nhap);
    soTienVND_duoc = soTienUSD_nhap * tyGia;
    printf("USD -> VND: %.2f VND\\n", soTienVND_duoc);
    return 0;
}`,

  'c-kdl-de15-l1': `#include <stdio.h>

int main() {
    float a, b, c;
    printf("Nhap 3 canh tam giac a, b, c: ");
    scanf("%f %f %f", &a, &b, &c);

    printf("Ba canh vua nhap: a = %.2f, b = %.2f, c = %.2f\\n", a, b, c);
    return 0;
}`,

  'c-kdl-de15-l2': `#include <stdio.h>
#include <math.h>

int main() {
    float a, b, c;
    double p, S;

    printf("Nhap 3 canh tam giac a, b, c: ");
    scanf("%f %f %f", &a, &b, &c);

    if (a > 0 && b > 0 && c > 0 &&
        a + b > c && a + c > b && b + c > a) {
        p = (a + b + c) / 2.0;
        S = sqrt(p * (p - a) * (p - b) * (p - c));
        printf("Dien tich tam giac S = %.2f\\n", S);
    } else {
        printf("Ba canh khong tao thanh tam giac hop le!\\n");
    }
    return 0;
}`,

  'c-kdl-de15-l3': `#include <stdio.h>
#include <math.h>

int main() {
    float a, b, c;
    double p, S;

    printf("Nhap 3 canh tam giac a, b, c: ");
    scanf("%f %f %f", &a, &b, &c);

    if (a <= 0 || b <= 0 || c <= 0 ||
        a + b <= c || a + c <= b || b + c <= a) {
        printf("Khong phai tam giac hop le!\\n");
        return 1;
    }

    // Dung double cho p va S vi sqrt() nhan double va tra ve double
    p = (double)(a + b + c) / 2.0;
    S = sqrt(p * (p - a) * (p - b) * (p - c));

    printf("Nua chu vi p = %.6f\\n", p);
    printf("Dien tich S  = %.6f\\n", S);
    return 0;
}`,

  'c-kdl-de17-l1': `#include <stdio.h>

int main() {
    char c;
    printf("Nhap mot ky tu: ");
    scanf(" %c", &c);

    printf("Ky tu: %c - Ma ASCII: %d\\n", c, c);
    return 0;
}`,

  'c-kdl-de17-l2': `#include <stdio.h>

int main() {
    char c;
    printf("Nhap mot ky tu: ");
    scanf(" %c", &c);

    if (c >= 'A' && c <= 'Z') {
        printf("'%c' la chu cai HOA\\n", c);
    } else if (c >= 'a' && c <= 'z') {
        printf("'%c' la chu cai THUONG\\n", c);
    } else if (c >= '0' && c <= '9') {
        printf("'%c' la CHU SO\\n", c);
    } else {
        printf("'%c' la ky tu DAC BIET\\n", c);
    }
    return 0;
}`,

  'c-kdl-de17-l3': `#include <stdio.h>

int main() {
    char c, doi;
    printf("Nhap mot ky tu: ");
    scanf(" %c", &c);

    if (c >= 'A' && c <= 'Z') {
        doi = c + 32; // 'a' - 'A' = 97 - 65 = 32
        printf("Doi sang chu thuong: %c (ASCII: %d)\\n", doi, doi);
    } else if (c >= 'a' && c <= 'z') {
        doi = c - 32;
        printf("Doi sang chu hoa: %c (ASCII: %d)\\n", doi, doi);
    } else {
        printf("Ky tu '%c' khong phai chu cai.\\n", c);
    }
    return 0;
}`,

  'c-kdl-de18-l1': `#include <stdio.h>

int main() {
    double x1, y1, x2, y2;

    printf("Nhap toa do diem A (x1 y1): ");
    scanf("%lf %lf", &x1, &y1);
    printf("Nhap toa do diem B (x2 y2): ");
    scanf("%lf %lf", &x2, &y2);

    printf("A(%.2f, %.2f) | B(%.2f, %.2f)\\n", x1, y1, x2, y2);
    return 0;
}`,

  'c-kdl-de18-l2': `#include <stdio.h>
#include <math.h>

int main() {
    double x1, y1, x2, y2, khoangCach;

    printf("Nhap toa do diem A (x1 y1): ");
    scanf("%lf %lf", &x1, &y1);
    printf("Nhap toa do diem B (x2 y2): ");
    scanf("%lf %lf", &x2, &y2);

    khoangCach = sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));

    printf("Khoang cach AB = %.4f\\n", khoangCach);
    return 0;
}`,

  'c-kdl-de18-l3': `#include <stdio.h>
#include <math.h>

double khoangCachDiem(double x1, double y1, double x2, double y2) {
    return sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));
}

int main() {
    double xA, yA, xB, yB, xC, yC;
    double AB, BC, CA, chuVi;

    printf("Nhap A (xA yA): ");
    scanf("%lf %lf", &xA, &yA);
    printf("Nhap B (xB yB): ");
    scanf("%lf %lf", &xB, &yB);
    printf("Nhap C (xC yC): ");
    scanf("%lf %lf", &xC, &yC);

    AB = khoangCachDiem(xA, yA, xB, yB);
    BC = khoangCachDiem(xB, yB, xC, yC);
    CA = khoangCachDiem(xC, yC, xA, yA);
    chuVi = AB + BC + CA;

    printf("AB = %.4f | BC = %.4f | CA = %.4f\\n", AB, BC, CA);
    printf("Chu vi tam giac ABC = %.4f\\n", chuVi);
    return 0;
}`,

  'c-kdl-de19-l1': `#include <stdio.h>

int main() {
    float x;
    int phanNguyen;

    printf("Nhap so thuc x: ");
    scanf("%f", &x);

    phanNguyen = (int)x; // Ep kieu tuong minh (cat bo phan thap phan)

    printf("Phan nguyen cua %.2f la: %d\\n", x, phanNguyen);
    return 0;
}`,

  'c-kdl-de19-l2': `#include <stdio.h>

int main() {
    float x, tuyetDoi;

    printf("Nhap so thuc x: ");
    scanf("%f", &x);

    if (x < 0) {
        tuyetDoi = -x;
    } else {
        tuyetDoi = x;
    }

    printf("|%.2f| = %.2f\\n", x, tuyetDoi);
    return 0;
}`,

  'c-kdl-de19-l3': `#include <stdio.h>

int main() {
    float x, thapPhan;
    int phanNguyen;

    printf("Nhap so thuc x (thu voi 3.7 va -3.7): ");
    scanf("%f", &x);

    phanNguyen = (int)x;      // Truncation toward zero: (int)(-3.7) == -3
    thapPhan = x - phanNguyen;

    printf("x = %.3f\\n", x);
    printf("(int)x = %d\\n", phanNguyen);
    printf("Phan thap phan bi mat = %.3f\\n", thapPhan);
    return 0;
}`,

  'c-kdl-de21-l1': `#include <stdio.h>

int main() {
    char c;
    int i;
    float f;
    double d;
    long l;

    printf("Kich thuoc char:   %lu byte\\n", (unsigned long)sizeof(c));
    printf("Kich thuoc int:    %lu byte\\n", (unsigned long)sizeof(i));
    printf("Kich thuoc float:  %lu byte\\n", (unsigned long)sizeof(f));
    printf("Kich thuoc double: %lu byte\\n", (unsigned long)sizeof(d));
    printf("Kich thuoc long:   %lu byte\\n", (unsigned long)sizeof(l));
    return 0;
}`,

  'c-kdl-de21-l2': `#include <stdio.h>
#include <limits.h>

int main() {
    printf("Gioi han int co dau: %d den %d\\n", INT_MIN, INT_MAX);
    printf("Gioi han unsigned int: 0 den %u\\n", UINT_MAX);
    return 0;
}`,

  'c-kdl-de21-l3': `#include <stdio.h>
#include <limits.h>

int main() {
    int maxInt = INT_MAX;
    int soTranSo = maxInt + 1;

    printf("INT_MAX     = %d\\n", maxInt);
    printf("INT_MAX + 1 = %d (quay vong ve INT_MIN do he bu 2)\\n", soTranSo);
    return 0;
}`,

  'c-kdl-de22-l1': `#include <stdio.h>

int main() {
    int n;
    printf("Nhap so nguyen khong am n: ");
    scanf("%d", &n);

    if (n < 0) {
        printf("So khong hop le (phai >= 0)!\\n");
        return 1;
    }

    printf("So n hop le: %d\\n", n);
    return 0;
}`,

  'c-kdl-de22-l2': `#include <stdio.h>

int main() {
    int n, nhiPhan[32], i = 0, j;

    printf("Nhap so nguyen khong am n: ");
    scanf("%d", &n);
    if (n < 0) {
        printf("So khong hop le!\\n");
        return 1;
    }

    if (n == 0) {
        printf("Nhi phan: 0\\n");
        return 0;
    }

    while (n > 0) {
        nhiPhan[i++] = n % 2;
        n = n / 2;
    }

    printf("Nhi phan: ");
    for (j = i - 1; j >= 0; j--) {
        printf("%d", nhiPhan[j]);
    }
    printf("\\n");
    return 0;
}`,

  'c-kdl-de22-l3': `#include <stdio.h>

int main() {
    int n, coSo, ketQua[32], i = 0, j;
    char kyTu[] = "0123456789ABCDEF";

    printf("Nhap so nguyen khong am n: ");
    scanf("%d", &n);
    printf("Nhap he co so muon doi (2..16): ");
    scanf("%d", &coSo);

    if (n < 0 || coSo < 2 || coSo > 16) {
        printf("Du lieu khong hop le!\\n");
        return 1;
    }

    if (n == 0) {
        printf("Ket qua he %d: 0\\n", coSo);
        return 0;
    }

    while (n > 0) {
        ketQua[i++] = n % coSo;
        n = n / coSo;
    }

    printf("Ket qua he %d: ", coSo);
    for (j = i - 1; j >= 0; j--) {
        printf("%c", kyTu[ketQua[j]]);
    }
    printf("\\n");
    return 0;
}`,

  'c-kdl-de23-l1': `#include <stdio.h>

int main() {
    float soKm;
    printf("Nhap so km di chuyen: ");
    scanf("%f", &soKm);

    printf("Quang duong da di: %.2f km\\n", soKm);
    return 0;
}`,

  'c-kdl-de23-l2': `#include <stdio.h>

int main() {
    float soKm;
    double tongTien;

    printf("Nhap so km di chuyen: ");
    scanf("%f", &soKm);
    if (soKm < 0) {
        printf("So km khong hop le!\\n");
        return 1;
    }

    if (soKm <= 0.5) {
        tongTien = 15000;
    } else {
        tongTien = 15000 + (soKm - 0.5) * 13500;
    }

    printf("Tong tien cuoc taxi: %.0f dong\\n", tongTien);
    return 0;
}`,

  'c-kdl-de23-l3': `#include <stdio.h>

int main() {
    float soKm;
    long tongTien, tienLamTron;

    printf("Nhap so km di chuyen: ");
    scanf("%f", &soKm);
    if (soKm < 0) {
        printf("So km khong hop le!\\n");
        return 1;
    }

    if (soKm <= 0.5) {
        tongTien = 15000;
    } else {
        tongTien = 15000 + (long)((soKm - 0.5) * 13500);
    }

    // Lam tron xuong hang nghin dong bang phep chia nguyen long
    tienLamTron = (tongTien / 1000) * 1000;

    printf("Tien truoc lam tron: %ld dong\\n", tongTien);
    printf("Tien sau lam tron:   %ld dong\\n", tienLamTron);
    return 0;
}`,

  'c-kdl-de25-l1': `#include <stdio.h>

int main() {
    float diem1, diem2, diem3;

    printf("Nhap diem 3 mon (0..10): ");
    scanf("%f %f %f", &diem1, &diem2, &diem3);

    printf("Diem 3 mon: %.2f | %.2f | %.2f\\n", diem1, diem2, diem3);
    return 0;
}`,

  'c-kdl-de25-l2': `#include <stdio.h>

int main() {
    float diem1, diem2, diem3, diemTB;

    printf("Nhap diem 3 mon (0..10): ");
    scanf("%f %f %f", &diem1, &diem2, &diem3);

    diemTB = (diem1 + diem2 + diem3) / 3;

    printf("Diem trung binh: %.2f\\n", diemTB);
    return 0;
}`,

  'c-kdl-de25-l3': `#include <stdio.h>

int main() {
    float diem1, diem2, diem3, diemTB;

    printf("Nhap diem 3 mon (0..10): ");
    scanf("%f %f %f", &diem1, &diem2, &diem3);

    if (diem1 < 0 || diem1 > 10 ||
        diem2 < 0 || diem2 > 10 ||
        diem3 < 0 || diem3 > 10) {
        printf("Diem phai nam trong khoang [0, 10]!\\n");
        return 1;
    }

    diemTB = (diem1 + diem2 + diem3) / 3;
    printf("Diem trung binh = %.2f -> Xep loai: ", diemTB);

    if (diemTB >= 8) {
        printf("Gioi\\n");
    } else if (diemTB >= 6.5) {
        printf("Kha\\n");
    } else if (diemTB >= 5) {
        printf("Trung binh\\n");
    } else {
        printf("Yeu\\n");
    }
    return 0;
}`,

  'c-kdl-de26-l1': `#include <stdio.h>

int main() {
    int namSinh, namHienTai;

    printf("Nhap nam sinh: ");
    scanf("%d", &namSinh);
    printf("Nhap nam hien tai: ");
    scanf("%d", &namHienTai);

    printf("Nam sinh: %d | Nam hien tai: %d\\n", namSinh, namHienTai);
    return 0;
}`,

  'c-kdl-de26-l2': `#include <stdio.h>

int main() {
    int namSinh, namHienTai, tuoi;

    printf("Nhap nam sinh: ");
    scanf("%d", &namSinh);
    printf("Nhap nam hien tai: ");
    scanf("%d", &namHienTai);

    tuoi = namHienTai - namSinh;
    printf("Tuoi (gan dung theo nam): %d\\n", tuoi);
    return 0;
}`,

  'c-kdl-de26-l3': `#include <stdio.h>

int main() {
    int namSinh, namHienTai, tuoi;

    printf("Nhap nam hien tai: ");
    scanf("%d", &namHienTai);

    do {
        printf("Nhap nam sinh (1900..%d): ", namHienTai);
        scanf("%d", &namSinh);
        if (namSinh < 1900 || namSinh > namHienTai) {
            printf("Nam sinh khong hop le! Vui long nhap lai.\\n");
        }
    } while (namSinh < 1900 || namSinh > namHienTai);

    tuoi = namHienTai - namSinh;
    printf("Tuoi cua ban la: %d\\n", tuoi);
    return 0;
}`,
};
