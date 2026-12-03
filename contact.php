<?php
// Sends the contact form to Eric's mailbox, then shows thanks.html.
$to   = 'eric.mottay@h-nu.net';
$from = 'eric.mottay@h-nu.net';   // OVH delivers mail only from an h-nu.net address

// Someone opening this file directly, without the form, goes back to the form.
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: contact.html'); exit; }

// Robots fill in the hidden "website" field. People never see it.
if (!empty($_POST['website'])) { header('Location: thanks.html'); exit; }

$name    = trim(str_replace(["\r", "\n"], ' ', $_POST['name'] ?? ''));
$email   = trim($_POST['email'] ?? '');
$topic   = trim(str_replace(["\r", "\n"], ' ', $_POST['subject'] ?? ''));
$message = trim($_POST['message'] ?? '');

if ($name === '' || $topic === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    header('Location: contact.html'); exit;
}

$subject = '=?UTF-8?B?' . base64_encode($topic) . '?=';
$headers = "From: h-nu website <$from>\r\n"
         . "Reply-To: $email\r\n"
         . "Content-Type: text/plain; charset=utf-8";

if (mail($to, $subject, "$message\n\n$name <$email>", $headers)) {
    header('Location: thanks.html');
} else {
    header('Location: contact.html');
}
