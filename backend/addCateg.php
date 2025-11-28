<?php
    session_start();
    require '../conn/connection.php';

    if ($_SERVER['REQUEST_METHOD'] === 'POST') 
    {
        $categName = $_POST['categName'];
        $categBudget = $_POST['categBudget'];

        $userID = $_SESSION['user_id'];

        $insertQuery = "INSERT INTO categories (category, expLimit, userId) VALUES (?, ?, ?)";
        $stmt = $conn->prepare($insertQuery);
        $stmt->bind_param("sdi", $categName, $categBudget, $userID);
        $stmt->execute();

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
?>