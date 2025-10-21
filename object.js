const obj = {
    marka: "Audi",
    modelis: "A4",
    gads: "2004"
}

console.log(obj.marka);

console.log(obj["marka"]);


if (obj.gads <= 2015) {
    console.log("Auto ir vecāks par 10 gadiem");
} else {
    console.log("Auto nav vecāks par 10 gadiem");
}