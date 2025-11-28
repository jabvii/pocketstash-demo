<?php 
    require '../conn/connection.php';
    session_start();

    if (!isset($_SESSION['user_id'])) {
        header("Location: login.php");
        exit();
    }

    $userID = $_SESSION['user_id'];

    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $income = $_POST['income'];
        $category_ids = $_POST['category_ids'] ?? []; // Retrieve category_ids or set as an empty array
        $budgets = $_POST['budget'] ?? []; // Retrieve budgets or set as an empty array

        $updateIncomeQuery = "UPDATE users SET income = ? WHERE id = ?";
        $stmt = $conn->prepare($updateIncomeQuery);
        $stmt->bind_param("di", $income, $userID);
        $stmt->execute();

        if (count($category_ids) === count($budgets)) 
        {
            foreach ($category_ids as $index => $category_id) 
            {
                $newBudget = $budgets[$index];

                $updateQuery = "UPDATE categories SET expLimit = ? WHERE id = ?";
                $stmt = $conn->prepare($updateQuery);
                $stmt->bind_param("di", $newBudget, $category_id);
                $stmt->execute();
            }

            $selectQuery = "SELECT SUM(expLimit) AS totalExpLimit FROM categories WHERE userID = $userID";
            $result = $conn->query($selectQuery);
            $row = $result->fetch_assoc();
            $newExpLimit = $row['totalExpLimit'];

            $updateQuery = "UPDATE users SET expLimit = ? WHERE id = ?";
            $stmt = $conn->prepare($updateQuery);
            $stmt->bind_param("di", $newExpLimit, $userID);
            $stmt->execute();
            
            header("location: ../home.php");
        }
    }
?>
