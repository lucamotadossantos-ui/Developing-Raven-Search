/// Código criado para testar comparação de strings para identifação de palavras.
///Criado por Lucas Mota dos Santos no dia 19 abr de 2026

///INCLUSÃO DAS BIBLIOTECAS
#include <stdio.h>
#include <string.h>
#include <cs50.h>

/// Nessa função através da library string.h consigo usar a função strcmp que compara as strings s1 e s2 e
/// A função strcmp () compara as duas strings s1e s2. A localidade não é levada em consideração (para uma comparação que leve em consideração a localidade, veja strcoll (3)). A comparação é feita usando caracteres sem sinal.

//strcmp () retorna um número inteiro indicando o resultado da comparação, da seguinte forma:

//0, se s1e s2forem iguais;

//um valor negativo se s1for menor que s2;

//um valor positivo se s1for maior que s2.

//A função strncmp () é semelhante, exceto que compara apenas os primeiros (no máximo) nbytes de s1e s2.


int main(void) {

    string answer = get_string("Qual o nome da montadora?\n");
    char str1[] = "Volkswagen";
    char str2[] = "Ford";
    char str3[] = "Renault";
    char str4[]= "Fiat";
    char str5[]= "Jeep";
    char str6[]= "Chevrolet";
    char str7[]= "Peugeot";
    char str8[]= "Citroen";
    char str9[]= "Honda";
    char str10[]= "Audi";
    char str11[]= "Hyundai";
    char str12[]= "Kia";
    char str13[]= "Alfa Romeo";
    char str14[]= "Nissan";
    char str15[]= "Land Rover";
    char str16[]= "Jaguar";
    char str17[]= "BMW";
    char str18[]= "Mini";
    char str19[]= "Porsche";
    char str20[]= "Mercedes-Benz";
    char str21[]= "Chery";
    char str22[]= "Volvo";
    char str23[]= "Suzuki";
    char str24[]= "Toyota";
    char str25[]= "Subaru";

        int Volkswagen = strcmp(answer, str1);
        int Ford = strcmp(answer, str2);
        int Renault = strcmp(answer, str3);
        int Fiat = strcmp(answer, str4);
        int Jeep = strcmp(answer, str5);
        int Chevrolet = strcmp(answer, str6);
        int Peugeot = strcmp(answer, str7);
        int Citroen = strcmp(answer, str8);
        int Honda = strcmp(answer, str9);
        int Audi = strcmp(answer, str10);
        int Hyundai = strcmp(answer, str11);
        int Kia = strcmp(answer, str12);
        int Alfa = strcmp(answer, str13);
        int Nissan = strcmp(answer, str14);
        int Land = strcmp(answer, str15);
        int Jaguar = strcmp(answer, str16);
        int BMW = strcmp(answer, str17);
        int Mini = strcmp(answer, str18);
        int Porsche = strcmp(answer, str19);
        int MercedesBenz = strcmp(answer, str20);
        int Chery = strcmp(answer, str21);
        int Volvo = strcmp(answer, str22);
        int Suzuki = strcmp(answer, str23);
        int Toyota = strcmp(answer, str24);
        int Subaru = strcmp(answer, str25);




if (Volkswagen == 0) {
   printf("O código da montadora é 11!\n");
}
else if (Ford == 0) {
   printf("O código da montadora é 12!");
   }
else if (Renault == 0) {
   printf("O código da montadora é 15!");
   }
else if (Fiat==0){
   printf("O código da montadora é 14!");
   }
else if (Jeep == 0){
   printf("O código da montadora é 14!");
   }
else if (Chevrolet == 0){
   printf("O código da montadora é 13!");
   }
else if (Citroen == 0){
   printf("O código da montadora é 16!");
   }
else if (Honda == 0){
   printf("O código da montadora é 18!");
}
else if (Peugeot == 0){
   printf("O código da montadora é 16!");
   }
else if (Audi == 0){
   printf("O código da montadora é 20!");
   }
else if (Hyundai == 0){
   printf("O código da montadora é 21!");
   }
else if (Kia == 0){
   printf("O código da montadora é 21!");
   }
else if (Alfa == 0){
   printf("O código da montadora é 22!");
   }
else if (Nissan == 0){
   printf("O código da montadora é 23!");
   }
else if (Land == 0){
   printf("O código da montadora é 24!");
   }
else if (Jaguar == 0){
   printf("O código da montadora é 24!");
   }
else if (BMW == 0){
   printf("O código da montadora é 25!");
   }
else if (Mini == 0){
   printf("O código da montadora é 25!");
   }
else if (Porsche == 0){
   printf("O código da montadora é 26!");
   }
else if (MercedesBenz == 0){
   printf("O código da montadora é 27!");
   }
else if (Chery == 0){
   printf("O código da montadora é 28!");
   }
else if (Volvo == 0){
   printf("O código da montadora é 29!");
   }
else if (Suzuki == 0){
   printf("O código da montadora é 20!");
   }
else if (Toyota == 0){
   printf("O código da montadora é 31!");
   }
else if (Subaru == 0){
   printf("O código da montadora é 32!");
   }



 string modelo = get_string("Qual o nome do modelo?\n");
 printf("%s %s \n", answer, modelo);

 string motor = get_string("Qual é a motorização?\n");

 char str110[] = "EA211 1.0 12V";
 char str111[] = "Up";
 char str112[] = "Fox Bluemotion";
 char str113[] = "Fox";
 char str114[]= "Gol G6";
 char str115[] = "Polo G6";
 char str116[]= "Polo Track";
 char str117[]= "Tera";
 char str118[]= "Voyage G6";
 char str119[]= "Golf G7";
 char str120[]= "EA888 2.0 16V";
 char str121[]= "Fusca";
 char str122[]= "Jetta";
 char str123[]= "T-Cross";
 char str124[]= "Virtus";
 char str125[]= "Nivus";
 char str126[]= "EA111 1.0 16V";
 char str127[]= "Gol G2";
 char str128[]= "Parati G2";
 char str129[]= "Gol G3";
 char str130[]= "Polo";
 char str131[]= "EA111 1.0 16V turbo";
 char str132[]= "Parati G3";
 char str133[]= "EA211 1.4 16V turbo";
 char str134[]= "Tiguan";
 char str135[]= "Golf Variant";
 char str136[]= "Tiguan Allspace";
 char str137[]= "Virtus GTS";
 char str138[]= "Nivus GTS";
 char str139[]= "Polo GTS";
 char str140[]= "EA211 1.6 16V MSI";
 char str141[]= "CrossFox";
 char str142[]= "SpaceFox";
 char str143[]= "Space Cross";
 char str144[]= "Saveiro G6";
 char str145[]= "EOS";
 char str146[]= "Passat";
 char str147[]= "Passat Variant";
 char str148[]= "Passat CC";
 char str149[]= "Passat B8";
 char str150[]= "Golf GTI";
 char str151[]= "EA189 2.0 16V turbo diesel TDI 122cv";
 char str152[]= "Amarok";
 char str153[]= "EA189 2.0 16V biturbo diesel TDI 163cv";
 char str154[]= "EA855 2.5 20V 5 cilindro aspirado 150cv";
 char str155[] = "Jetta G5";
 char str156[]= "Jetta Variant G5";
 char str157[]= "2.8 30V V6";
 char str158[]= "FPT 3.0 16V Turbo Diesel Euro 6(F1C)";
 char str159[]= "Delivery Express";
 char str160[]= "Delivery 6.170";
 char str161[]= "EA897evo 3.0 24V V6 turbo diesel TDI";
 char str162[]= "3.2 24V V6 FSI";
 char str163[]= "4.2 32V V8 FSI";
 char str164[]= "Touareg";
 char str165[]= "4.2 40V V8";


 int x = strcmp(motor, str110); //EA211 1.0 12V
 int y = strcmp(modelo, str111); //Up
 int z = strcmp(modelo, str112); //Fox Bluemotion
 int w = strcmp(modelo, str113); //Fox
 int t = strcmp(modelo, str114); //Gol G6
 int p = strcmp(modelo, str115); //Polo G6
 int e = strcmp(modelo, str116); //Polo Track
 int f = strcmp(modelo, str117); //Tera
 int g = strcmp(modelo, str118); //Voyage G6
 int h = strcmp(modelo, str119); //Golf G7
 int k = strcmp(motor, str120); //EA888 2.0 16V
 int r = strcmp(modelo, str121); //Fusca
 int l = strcmp(modelo, str122); //Jetta
 int c = strcmp(modelo, str123); //T-Cross
 int a = strcmp(modelo, str124); //Virtus
 int b = strcmp(modelo, str125); //Nivus
 int d = strcmp(motor, str126); //EA111 1.0 16V
 int s = strcmp(modelo, str127); //Gol G2
 int u = strcmp(modelo, str128); //Parati G2
 int aa = strcmp(modelo, str129); //Gol G3
 int bb = strcmp(modelo, str130); //Polo
 int cc = strcmp(motor, str131); //EA111 1.0 16V Turbo
 int dd = strcmp(modelo, str132); //Parati G3
 int ee = strcmp(motor, str133); //Ea211 1.4 16V Turbo
 int ff = strcmp(modelo, str134); //Tiguan
 int gg = strcmp(modelo, str135); // Golf Variant
 int hh = strcmp(modelo, str136);  //Tiguan Allspace
 int ii = strcmp(modelo, str137); //Virtus GTS
 int jj = strcmp(modelo, str138); //Nivus GTS
 int kk = strcmp(modelo, str139); //Polo GTS
 int ll = strcmp(motor, str140); //EA211 1.6 16V NSI
 int mm = strcmp(modelo, str141); //CrossFox
 int nn = strcmp(modelo, str142); //SpaceFox
 int oo = strcmp(modelo, str143); //Space Cross
 int pp = strcmp(modelo, str144); //Saveiro G6
 int qq = strcmp(modelo, str145); //EOS
 int rr = strcmp(modelo, str146); //Passat
 int ss = strcmp(modelo, str147); //Passat Variant
 int tt = strcmp(modelo, str148); //Passat CC
 int uu = strcmp(modelo, str149); //Passat B8
 int vv = strcmp(modelo, str150); //Golf GTI
 int ww = strcmp(motor, str151); //EA189 2.0 16V turbo diesel 122cv
 int zz = strcmp(modelo, str152); //Amarok
 int yy = strcmp(motor, str153); //EA1889 2.0 16V biturbo diesel 163cv
 int a1 = strcmp(motor, str154); //EA855 2.5 20V 5 cilindros
 int b1 = strcmp(modelo, str155); //Jetta G5
 int c1 = strcmp(modelo, str156); //Jetta Variant G5
 int d1 = strcmp(motor, str157); //2.8 30V V6
 int e1 = strcmp(motor, str158); //FPT 3.0 16V turbo diesel (F1C)
 int f1 = strcmp(modelo, str159); //Delivery Express
 int g1 = strcmp(modelo, str160); //Delivery 6.170
 int h1 = strcmp(motor, str161); //




// Modelo Up EA211 1.0 12V TSI(turbo) ou MPI de 2014 a 2021
if (x == 0 && y == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
 }

 // Modelo Fox Bluemotion de 13-16 EA211 1.0 12V MPI
else if (z == 0 && x == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

//Modelo Fox (15-18) EA211 1.0 12V 3cils.
else if (w == 0 && x == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

// Modelo VW Gol G6 1.0 EA211 MPI 3cils.
else if (t == 0 && x == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

//Modelo Polo G6 EA211 (2017>) MPI EA211
else if (p == 0 && x == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

// Modelo Polo Track EA211 1.0 12V MPI 2023>
else if (e == 0 && x == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

//Modelo Tera 1.0 TSi Turbo 2025>
else if (f == 0 && x == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

//Modelo Voayge G6(16-22) EA211 MPi
else if (g == 0 && x == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

//Modelo Golf MK7 (16-17) TSI EA211 1.0 12V turbo
else if (h == 0 && x == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

// Modelo Fusca EA888 1ª e 2ª geração 2.0 16V (12-13)
else if (r == 0 && k == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111502! \n", answer, modelo, motor);
}

//Modelo T-Cross EA211 1.0 12V 3cils.
else if (c == 0 && x == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

//Modelo Nivus 2020> 1.0 turbo TSI 12V 3cil
else if (b == 0 && x == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

//Modelo Gol G2 1.0 16V AT Aspirado EA111
else if (d == 0 && s == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111500! \n", answer, modelo, motor);
}

//Modelo Parati G2 1.0 16V AT Aspirado
else if (u == 0 && d == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111500! \n", answer, modelo, motor);
}

//Modelo Gol G3 1.0 16V Turbo EA111
else if (aa == 0 && cc == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111500! \n", answer, modelo, motor);
}

//Modelo Polo Classic EA111 1.0 16V aspirado AT
else if (bb == 0 && d == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111500! \n", answer, modelo, motor);
}

//Modelo Golf G7 1.4 16V turbo
else if (h == 0 && ee == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

// Modelo Fusca EA888 1ª e 2ª geração 2.0 16V (12-13)
else if (r == 0 && k == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111502! \n", answer, modelo, motor);
}

//Modelo Jetta G6 EA888 1ª geração e 2ª geração 2.0 16V (11-13)
else if (l == 0 && k == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111502! \n", answer, modelo, motor);
}

//Modelo T-Cross EA211 1.4 turbo
else if (c == 0 && ee == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

//Modelo Virtus 22> EA211 1.0 turbo 170TSI
else if (a == 0 && x == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

//Modelo Nivus 2020> 1.0 turbo TSI 12V 3cil
else if (b == 0 && x == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

//Modelo Gol G2 1.0 16V AT Aspirado EA111
else if (d == 0 && s == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111500! \n", answer, modelo, motor);
}

//Modelo Parati G2 1.0 16V AT Aspirado
else if (u == 0 && d == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111500! \n", answer, modelo, motor);
}

//Modelo Gol G3 1.0 16V Turbo EA111
else if (aa == 0 && cc == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111500! \n", answer, modelo, motor);
}

//Modelo Polo Classic EA111 1.0 16V aspirado AT
else if (bb == 0 && d == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111500! \n", answer, modelo, motor);
}

//Modelo Parati g3 1.0 ea111 16v Aspirado AT
else if (d == 0 && dd == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111500! \n", answer, modelo, motor);
}

//Modelo Parati G3 1.0 16V turbo
else if (dd == 0 & cc == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111500! \n", answer, modelo, motor);
}

//Modelo Tiguan Allspace 1.4 16v Turbo
else if (ee == 0 && hh == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

//Modelo Tiguan  1.4 16v Turbo
else if (ee == 0 && ff == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

//Modelo Golf Variant 1.4 16V Turbo
else if (ee == 0 && gg == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

//Modelo Virtus GTS 1.4 16V
else if (ee == 0 && ii == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

//Modelo Nivus GTS
else if (ee == 0 && jj == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

//Modelo Polo GTS
else if (ee == 0 && kk == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}


//Modelo CrossFox 1.6 16V MsI
else if (mm == 0 && ll == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

//Modelo SpaceFox 1.6 MSI
else if (nn == 0 && ll == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

//Modelo Space Cross 1.6 MSI
else if (oo == 0 && ll == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

//Modelo Saveiro G6
else if (pp == 0 && ll == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

//Modelo Virtus 1.6 16V MSI
else if (a == 0 && ll == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

//Golf G7 1.6 16V MSII
else if (h == 0 && ll == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}

//Modelo Voyage G6 1.6 16V MSI
else if (g == 0 && ll == 0)
{
   printf("O código do Kit de Sincronismo do %s %s %s é o 111501! \n", answer, modelo, motor);
}



}
