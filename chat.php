<?php
$data = json_decode(file_get_contents("php://input"), true);
$message = strtolower(trim($data['message'] ?? ""));

$response = "I can help with cybersecurity, IT support, or awareness training.";

// Greeting detection (SMART)
if (
    strpos($message, "hi") !== false ||
    strpos($message, "hello") !== false ||
    strpos($message, "hey") !== false
) {
    $response = "Hi 👋 Welcome to Mamadi Digital Security 🔐. How can I assist you today?";
}
elseif (strpos($message, "cyber") !== false) {
    $response = "🔐 MDS provides cybersecurity risk assessments, threat monitoring, and protection solutions.";
}
elseif (strpos($message, "it") !== false || strpos($message, "support") !== false) {
    $response = "💻 Our IT support includes troubleshooting, installations, and system maintenance.";
}
elseif (strpos($message, "training") !== false) {
    $response = "📚 We offer cybersecurity awareness training for individuals and organizations.";
}
elseif (strpos($message, "contact") !== false) {
    $response = "📧 You can contact us at info@mamadidigitalsecurity.co.za";
}

echo $response;
