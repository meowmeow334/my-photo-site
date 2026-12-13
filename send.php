<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = htmlspecialchars($_POST['name']);
    $contact = htmlspecialchars($_POST['contact']);
    $message = htmlspecialchars($_POST['message']);


    echo "<h1>Спасибо за заявку, " . $name . "!</h1>";
    echo "<p>Я свяжусь с вами по контакту: <b>" . $contact . "</b></p>";
    echo "<p>Ваше сообщение: " . $message . "</p>";
    echo "<br><a href='index.html'>Вернуться на главную</a>";
} else {
    echo "Ошибка: данные не отправлены.";
}
?>