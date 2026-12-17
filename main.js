import java.io.File;
import java.math.BigInteger;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

public class Main {

    public static void main(String[] args) {

        try {

            // ==========================================
            // 1. READ THE JSON FILE
            // ==========================================

            ObjectMapper mapper = new ObjectMapper();

            JsonNode root = mapper.readTree(
                new File("testcse.json")
            );

            // ==========================================
            // 2. READ n AND k
            // ==========================================

            int n = root.get("keys").get("n").asInt();
            int k = root.get("keys").get("k").asInt();

            System.out.println("n = " + n);
            System.out.println("k = " + k);

            // ==========================================
            // 3. CREATE ARRAYS
            // ==========================================

            BigInteger[] x = new BigInteger[k];
            BigInteger[] y = new BigInteger[k];

            // ==========================================
            // 4. READ THE FIRST k ROOTS FROM JSON
            // ==========================================

            int count = 0;

            for (int i = 1; i <= n && count < k; i++) {

                String key = String.valueOf(i);

                JsonNode point = root.get(key);

                // Skip if this key doesn't exist
                if (point == null) {
                    continue;
                }

                // The JSON key is x
                x[count] = BigInteger.valueOf(i);

                // Read base
                int base = point.get("base").asInt();

                // Read value as String
                String value = point.get("value").asText();

                // Convert value from its base to decimal
                y[count] = new BigInteger(value, base);

                count++;
            }

            // ==========================================
            // 5. PRINT THE CONVERTED VALUES
            // ==========================================

            System.out.println("\nConverted values:");

            for (int i = 0; i < k; i++) {

                System.out.println(
                    "x = " + x[i] +
                    ", y = " + y[i]
                );
            }

            // ==========================================
            // 6. LAGRANGE INTERPOLATION
            //    FIND c = P(0)
            // ==========================================

            BigInteger numeratorSum = BigInteger.ZERO;

            for (int i = 0; i < k; i++) {

                BigInteger numerator = y[i];
                BigInteger denominator = BigInteger.ONE;

                for (int j = 0; j < k; j++) {

                    if (i != j) {

                        // numerator *= (0 - x[j])
                        numerator = numerator.multiply(
                            x[j].negate()
                        );

                        // denominator *= (x[i] - x[j])
                        denominator = denominator.multiply(
                            x[i].subtract(x[j])
                        );
                    }
                }

                // Add this Lagrange term
                numeratorSum = numeratorSum.add(
                    numerator.divide(denominator)
                );
            }

            // ==========================================
            // 7. PRINT CONSTANT c
            // ==========================================

            System.out.println();
            System.out.println("Constant c = " + numeratorSum);

        } catch (Exception e) {

            System.out.println(
                "Error reading JSON file: " + e.getMessage()
            );
        }
    }
}
