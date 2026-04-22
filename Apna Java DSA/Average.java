import java.util.Scanner;

public class Average {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    System.out.print("Enter Your first Number");
    int A = sc.nextInt();
    System.out.println("Enter Your Second Number");
    int B = sc.nextInt();
    System.out.println("Enter Your Third Number");
    int C = sc.nextInt();

    int sum = A + B + C;
    int Average = sum / 3;
    System.out.println("This is the Average of " + Average);
    System.out.println("Hello World");
  }
}
