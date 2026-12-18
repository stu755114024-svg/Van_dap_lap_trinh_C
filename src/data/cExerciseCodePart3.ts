export const C_EXERCISE_CODE_PART3: Record<string, string> = {
  'c-kdl-de27-l1': `#include <stdio.h>

int main() {
    float a1, b1, a2, b2;

    printf("Nhap so phuc z1 (a1 b1): ");
    scanf("%f %f", &a1, &b1);
    printf("Nhap so phuc z2 (a2 b2): ");
    scanf("%f %f", &a2, &b2);

    printf("z1 = %.2f + %.2fi\\n", a1, b1);
    printf("z2 = %.2f + %.2fi\\n", a2, b2);
    return 0;
}`,

  'c-kdl-de27-l2': `#include <stdio.h>

int main() {
    float a1, b1, a2, b2;
    float tongThuc, tongAo;

    printf("Nhap so phuc z1 (a1 b1): ");
    scanf("%f %f", &a1, &b1);
    printf("Nhap so phuc z2 (a2 b2): ");
    scanf("%f %f", &a2, &b2);

    tongThuc = a1 + a2;
    tongAo = b1 + b2;

    printf("Tong z1 + z2 = %.2f + %.2fi\\n", tongThuc, tongAo);
    return 0;
}`,

  'c-kdl-de27-l3': `#include <stdio.h>

int main() {
    float a1, b1, a2, b2;
    float tongThuc, tongAo, tichThuc, tichAo;

    printf("Nhap so phuc z1 (a1 b1): ");
    scanf("%f %f", &a1, &b1);
    printf("Nhap so phuc z2 (a2 b2): ");
    scanf("%f %f", &a2, &b2);

    tongThuc = a1 + a2;
    tongAo = b1 + b2;

    /* (a1 + b1*i)*(a2 + b2*i) = (a1*a2 - b1*b2) + (a1*b2 + a2*b1)*i vi i^2 = -1 */
    tichThuc = a1 * a2 - b1 * b2;
    tichAo = a1 * b2 + a2 * b1;

    printf("Tong = %.2f + %.2fi\\n", tongThuc, tongAo);
    printf("Tich = %.2f + %.2fi\\n", tichThuc, tichAo);
    return 0;
}`,

  'c-kdl-de29-l1': `#include <stdio.h>

int main() {
    double soMet;

    printf("Nhap chieu dai (met): ");
    scanf("%lf", &soMet);

    printf("Chieu dai da nhap: %.2f m\\n", soMet);
    return 0;
}`,

  'c-kdl-de29-l2': `#include <stdio.h>

int main() {
    double soMet, soFeet, soInch;

    printf("Nhap chieu dai (met): ");
    scanf("%lf", &soMet);

    soFeet = soMet * 3.28084;
    soInch = soMet * 39.3701;

    printf("%.2f m = %.2f feet\\n", soMet, soFeet);
    printf("%.2f m = %.2f inch\\n", soMet, soInch);
    return 0;
}`,

  'c-kdl-de29-l3': `#include <stdio.h>

int main() {
    double soMet, soFeet, soInch;
    char donVi;

    printf("Nhap chieu dai (met): ");
    scanf("%lf", &soMet);
    printf("Chon don vi doi (f: feet, i: inch, c: ca hai): ");
    scanf(" %c", &donVi); /* Dau cach truoc %c bo qua ky tu Enter con sot */

    soFeet = soMet * 3.28084;
    soInch = soMet * 39.3701;

    if (donVi == 'f' || donVi == 'F') {
        printf("%.2f m = %.2f feet\\n", soMet, soFeet);
    } else if (donVi == 'i' || donVi == 'I') {
        printf("%.2f m = %.2f inch\\n", soMet, soInch);
    } else if (donVi == 'c' || donVi == 'C') {
        printf("%.2f m = %.2f feet = %.2f inch\\n", soMet, soFeet, soInch);
    } else {
        printf("Lua chon khong hop le!\\n");
    }
    return 0;
}`,

  'c-kdl-de30-l1': `#include <stdio.h>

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

    printf("Goc: %.2f | Lai suat: %.2f%%/nam | So nam: %d\\n",
           soTienGoc, laiSuat, soNam);
    return 0;
}`,

  'c-kdl-de30-l2': `#include <stdio.h>

int main() {
    double soTienGoc, soTienTichLuy;
    float laiSuat;
    int soNam, i;

    printf("Nhap so tien goc: ");
    scanf("%lf", &soTienGoc);
    printf("Nhap lai suat (%%/nam): ");
    scanf("%f", &laiSuat);
    printf("Nhap so nam gui: ");
    scanf("%d", &soNam);

    soTienTichLuy = soTienGoc;
    for (i = 1; i <= soNam; i++) {
        soTienTichLuy = soTienTichLuy + soTienTichLuy * laiSuat / 100.0;
        printf("Sau nam %d: %.2f\\n", i, soTienTichLuy);
    }
    return 0;
}`,

  'c-kdl-de30-l3': `#include <stdio.h>

int main() {
    double soTienGoc, soTienTichLuy, mucTieu;
    float laiSuat;
    int soNam = 0;

    printf("Nhap so tien goc: ");
    scanf("%lf", &soTienGoc);
    printf("Nhap lai suat (%%/nam): ");
    scanf("%f", &laiSuat);
    printf("Nhap so tien muc tieu: ");
    scanf("%lf", &mucTieu);

    if (soTienGoc <= 0 || laiSuat <= 0 || mucTieu <= 0) {
        printf("Du lieu khong hop le (tien goc va lai suat phai > 0)!\\n");
        return 1;
    }

    soTienTichLuy = soTienGoc;
    while (soTienTichLuy < mucTieu) {
        soTienTichLuy += soTienTichLuy * laiSuat / 100.0;
        soNam++;
    }

    printf("Can %d nam de dat %.2f (tich luy: %.2f)\\n",
           soNam, mucTieu, soTienTichLuy);
    return 0;
}`,

  'c-kdl-de31-l1': `#include <stdio.h>

int main() {
    char c;
    int i;

    printf("Nhap 10 ky tu:\\n");
    for (i = 0; i < 10; i++) {
        printf("Ky tu thu %d: ", i + 1);
        scanf(" %c", &c);
        printf("Ky tu: %c | Ma ASCII: %d\\n", c, c);
    }
    return 0;
}`,

  'c-kdl-de31-l2': `#include <stdio.h>

int main() {
    char c;
    int i, demChuCai = 0, demChuSo = 0;

    printf("Nhap 10 ky tu:\\n");
    for (i = 0; i < 10; i++) {
        scanf(" %c", &c);
        if ((c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z')) {
            demChuCai++;
        } else if (c >= '0' && c <= '9') {
            demChuSo++;
        }
    }

    printf("So chu cai: %d\\n", demChuCai);
    printf("So chu so: %d\\n", demChuSo);
    return 0;
}`,

  'c-kdl-de31-l3': `#include <stdio.h>

int main() {
    char c;
    int i, demChuCai = 0, demChuSo = 0, demDacBiet = 0;

    printf("Nhap 10 ky tu:\\n");
    for (i = 0; i < 10; i++) {
        scanf(" %c", &c);
        if ((c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z')) {
            demChuCai++;
        } else if (c >= '0' && c <= '9') {
            demChuSo++;
        } else {
            demDacBiet++;
        }
    }

    printf("=== THONG KE 10 KY TU ===\\n");
    printf("Chu cai      : %d\\n", demChuCai);
    printf("Chu so       : %d\\n", demChuSo);
    printf("Ky tu dac biet: %d\\n", demDacBiet);
    printf("Tong cong    : %d\\n", demChuCai + demChuSo + demDacBiet);
    return 0;
}`,

  'c-kdl-de33-l1': `#include <stdio.h>

int main() {
    int i = 0;
    unsigned int ui = 0;
    long l = 0;
    unsigned long ul = 0;

    printf("Kich thuoc int          : %lu byte\\n", (unsigned long)sizeof(i));
    printf("Kich thuoc unsigned int : %lu byte\\n", (unsigned long)sizeof(ui));
    printf("Kich thuoc long         : %lu byte\\n", (unsigned long)sizeof(l));
    printf("Kich thuoc unsigned long: %lu byte\\n", (unsigned long)sizeof(ul));
    return 0;
}`,

  'c-kdl-de33-l2': `#include <stdio.h>
#include <limits.h>

int main() {
    printf("INT_MIN   = %d\\n", INT_MIN);
    printf("INT_MAX   = %d\\n", INT_MAX);
    printf("UINT_MAX  = %u\\n", UINT_MAX);
    printf("LONG_MAX  = %ld\\n", LONG_MAX);
    printf("ULONG_MAX = %lu\\n", ULONG_MAX);
    /* UINT_MAX xap xi gap doi INT_MAX vi int danh 1 bit cao nhat lam bit dau */
    return 0;
}`,

  'c-kdl-de33-l3': `#include <stdio.h>
#include <limits.h>

int main() {
    int soInt = -1;
    unsigned int soUInt = -1;

    printf("soInt (in %%d)  = %d\\n", soInt);
    printf("soUInt (in %%u) = %u\\n", soUInt);
    printf("UINT_MAX       = %u\\n", UINT_MAX);
    /* Trong bu 2, -1 co tat ca cac bit bang 1; kieu unsigned doc thanh UINT_MAX */
    return 0;
}`,

  'c-kdl-de34-l1': `#include <stdio.h>

int main() {
    double x;
    int phanNguyen;

    printf("Nhap so thuc x: ");
    scanf("%lf", &x);

    phanNguyen = (int)x; /* Cat bo phan thap phan ve phia 0, khong lam tron */
    printf("x = %.2f | Phan nguyen (int)x = %d\\n", x, phanNguyen);
    return 0;
}`,

  'c-kdl-de34-l2': `#include <stdio.h>

int main() {
    double x;
    int lamTron;

    printf("Nhap so thuc x: ");
    scanf("%lf", &x);

    if (x >= 0) {
        lamTron = (int)(x + 0.5);
    } else {
        lamTron = (int)(x - 0.5);
    }

    printf("Lam tron thu cong cua %.2f la: %d\\n", x, lamTron);
    return 0;
}`,

  'c-kdl-de34-l3': `#include <stdio.h>
#include <math.h>

int main() {
    double x, test1 = 2.5, test2 = -2.5;
    int lamTron;

    printf("Nhap so thuc x: ");
    scanf("%lf", &x);

    lamTron = (x >= 0) ? (int)(x + 0.5) : (int)(x - 0.5);
    printf("x = %.2f -> Tu viet: %d | round(x): %.0f\\n", x, lamTron, round(x));

    printf("2.5  -> Tu viet: %d | round(2.5): %.0f\\n",
           (int)(test1 + 0.5), round(test1));
    printf("-2.5 -> Tu viet: %d | round(-2.5): %.0f\\n",
           (int)(test2 - 0.5), round(test2));
    return 0;
}`,

  'c-kdl-de35-l1': `#include <stdio.h>

int main() {
    float dai, rong, cao;

    printf("Nhap chieu dai, chieu rong, chieu cao: ");
    scanf("%f %f %f", &dai, &rong, &cao);

    printf("Dai: %.2f | Rong: %.2f | Cao: %.2f\\n", dai, rong, cao);
    return 0;
}`,

  'c-kdl-de35-l2': `#include <stdio.h>

int main() {
    float dai, rong, cao, dienTich, theTich;

    printf("Nhap chieu dai, chieu rong, chieu cao: ");
    scanf("%f %f %f", &dai, &rong, &cao);

    dienTich = 2 * (dai * rong + dai * cao + rong * cao);
    theTich = dai * rong * cao;

    printf("Dien tich toan phan: %.2f\\n", dienTich);
    printf("The tich            : %.2f\\n", theTich);
    return 0;
}`,

  'c-kdl-de35-l3': `#include <stdio.h>

int main() {
    float dai, rong, cao, dienTich, theTich;

    do {
        printf("Nhap chieu dai, chieu rong, chieu cao (> 0): ");
        scanf("%f %f %f", &dai, &rong, &cao);
        if (dai <= 0 || rong <= 0 || cao <= 0) {
            printf("Loi: cac kich thuoc phai lon hon 0, nhap lai!\\n");
        }
    } while (dai <= 0 || rong <= 0 || cao <= 0);

    dienTich = 2 * (dai * rong + dai * cao + rong * cao);
    theTich = dai * rong * cao;

    printf("Dien tich toan phan: %.2f\\n", dienTich);
    printf("The tich            : %.2f\\n", theTich);
    return 0;
}`,

  'c-kdl-de36-l1': `#include <stdio.h>

int main() {
    double doK;

    printf("Nhap nhiet do (Kelvin): ");
    scanf("%lf", &doK);

    if (doK < 0) {
        printf("Loi: khong co nhiet do am tuyet doi theo Kelvin!\\n");
        return 1;
    }

    printf("Nhiet do hop le: %.2f K\\n", doK);
    return 0;
}`,

  'c-kdl-de36-l2': `#include <stdio.h>

int main() {
    double doK, doC, doF;

    printf("Nhap nhiet do (Kelvin): ");
    scanf("%lf", &doK);

    if (doK < 0) {
        printf("Loi: khong co nhiet do am tuyet doi theo Kelvin!\\n");
        return 1;
    }

    doC = doK - 273.15;
    doF = doC * 9.0 / 5.0 + 32.0;

    printf("%.2f K = %.2f C = %.2f F\\n", doK, doC, doF);
    return 0;
}`,

  'c-kdl-de36-l3': `#include <stdio.h>

int main() {
    char donVi;
    double giaTri, doC, doF, doK;

    printf("Nhap gia tri nhiet do: ");
    scanf("%lf", &giaTri);
    printf("Nhap don vi (C, F hoac K): ");
    scanf(" %c", &donVi);

    if (donVi == 'C' || donVi == 'c') {
        doC = giaTri;
        doK = doC + 273.15;
        doF = doC * 9.0 / 5.0 + 32.0;
    } else if (donVi == 'F' || donVi == 'f') {
        doF = giaTri;
        doC = (doF - 32.0) * 5.0 / 9.0;
        doK = doC + 273.15;
    } else if (donVi == 'K' || donVi == 'k') {
        doK = giaTri;
        doC = doK - 273.15;
        doF = doC * 9.0 / 5.0 + 32.0;
    } else {
        printf("Don vi khong hop le!\\n");
        return 1;
    }

    if (doK < 0) {
        printf("Loi: nhiet do thap hon 0 K (khong do tuyet doi)!\\n");
        return 1;
    }

    printf("Ket qua: %.2f C = %.2f F = %.2f K\\n", doC, doF, doK);
    return 0;
}`,

  'c-kdl-de38-l1': `#include <stdio.h>

int main() {
    unsigned long doanhSo;

    printf("Nhap doanh so ban hang (VND): ");
    scanf("%lu", &doanhSo);

    printf("Doanh so da nhap: %lu VND\\n", doanhSo);
    return 0;
}`,

  'c-kdl-de38-l2': `#include <stdio.h>

int main() {
    unsigned long doanhSo;
    double tienThuong;

    printf("Nhap doanh so ban hang (VND): ");
    scanf("%lu", &doanhSo);

    if (doanhSo < 50000000UL) {
        tienThuong = 0;
    } else if (doanhSo <= 100000000UL) {
        tienThuong = doanhSo * 0.02;
    } else {
        tienThuong = doanhSo * 0.03;
    }

    printf("Tien thuong: %.0f VND\\n", tienThuong);
    return 0;
}`,

  'c-kdl-de38-l3': `#include <stdio.h>
#include <limits.h>

int main() {
    unsigned long doanhSo = 3000000000UL; /* 3 ty VND vuot INT_MAX (~2.14 ty) */
    double tienThuong;

    printf("Gioi han INT_MAX = %d\\n", INT_MAX);
    printf("Doanh so (unsigned long) = %lu VND\\n", doanhSo);

    /* Dung double khi nhan ty le phan tram de giu do chinh xac va tranh tran so */
    tienThuong = doanhSo * 0.03;
    printf("Tien thuong (3%%) = %.0f VND\\n", tienThuong);
    return 0;
}`,

  'c-kdl-de39-l1': `#include <stdio.h>

int main() {
    float soFloat = 1.0f / 3;
    double soDouble = 1.0 / 3;

    printf("float  (1.0f / 3) = %.10f\\n", soFloat);
    printf("double (1.0  / 3) = %.10f\\n", soDouble);
    return 0;
}`,

  'c-kdl-de39-l2': `#include <stdio.h>

int main() {
    float tongFloat = 0.0f;
    double tongDouble = 0.0;
    int i;

    for (i = 0; i < 10; i++) {
        tongFloat += 0.1f;
        tongDouble += 0.1;
    }

    printf("Tong 10 lan 0.1 (float)  = %.10f\\n", tongFloat);
    printf("Tong 10 lan 0.1 (double) = %.10f\\n", tongDouble);
    printf("Gia tri ly thuyet        = 1.0000000000\\n");
    return 0;
}`,

  'c-kdl-de39-l3': `#include <stdio.h>
#include <math.h>

int main() {
    double tongDouble = 0.0;
    int i;

    for (i = 0; i < 10; i++) {
        tongDouble += 0.1;
    }

    /* So thuc 0.1 khong bieu dien chinh xac tuyet doi trong he nhi phan */
    printf("So sanh truc tiep (tongDouble == 1.0): %s\\n",
           (tongDouble == 1.0) ? "Dung" : "Sai");
    printf("So sanh voi sai so |x - 1.0| < 1e-9  : %s\\n",
           (fabs(tongDouble - 1.0) < 1e-9) ? "Dung" : "Sai");
    return 0;
}`,
};
