let email = "santiago@test.com";

function maskEmail(email) {

  const [local, domain] = email.split("@");


  const masked =
    local[0] + "*".repeat(local.length - 2) + local[local.length - 1];

  return masked + "@" + domain;
}

console.log(maskEmail(email));