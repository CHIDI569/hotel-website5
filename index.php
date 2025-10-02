<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
	$name = htmlspecialchars($_POST['name'] ?? '');
	$email = htmlspecialchars($_POST['email'] ?? '');
	$room = htmlspecialchars($_POST['room'] ?? '');
	$checkin = htmlspecialchars($_POST['checkin'] ?? '');
	$checkout = htmlspecialchars($_POST['checkout'] ?? '');

	// Here you would normally save to a database or send an email
	// For demo, just return a success message
	echo "Thank you, $name! Your booking for a $room from $checkin to $checkout has been received.";
	exit;
}
?>
