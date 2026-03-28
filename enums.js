"use strict";
// 1 ==> TypeScripts Enums in Js ?
// (i) ==> Basic Enums in typeScripts ?
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
    Direction[Direction["Left"] = 2] = "Left";
    Direction[Direction["Right"] = 3] = "Right";
})(Direction || (Direction = {}));
;
var move = Direction.Up;
console.log(move);
var move = Direction.Down;
console.log(move);
var move = Direction.Left;
console.log(move);
var move = Direction.Right;
console.log(move);
// (ii) ==> Custom Number Enums in typeScripts ?
var Status;
(function (Status) {
    Status[Status["Success"] = 1] = "Success";
    Status[Status["Error"] = 2] = "Error";
    Status[Status["Pending"] = 3] = "Pending";
})(Status || (Status = {}));
;
console.log(Status);
console.log(Status.Success);
console.log(Status.Error);
console.log(Status.Pending);
// (iii) ==> Auto Increment  Enums in typeScripts ?
var OrderStatus;
(function (OrderStatus) {
    OrderStatus[OrderStatus["Placed"] = 1] = "Placed";
    OrderStatus[OrderStatus["Shipped"] = 2] = "Shipped";
    OrderStatus[OrderStatus["Delivered"] = 3] = "Delivered";
})(OrderStatus || (OrderStatus = {}));
;
console.log(OrderStatus);
console.log(OrderStatus.Placed);
console.log(OrderStatus.Shipped);
console.log(OrderStatus.Delivered);
// (iv) ==> String  Enums in typeScripts ?
var Role;
(function (Role) {
    Role["Admin"] = "Admin";
    Role["User"] = "User";
})(Role || (Role = {}));
;
console.log(Role.Admin);
console.log(Role.User);
// (v) ==> HetroGeneous  Enums in typeScripts (Mix of Types) ?
var Mix;
(function (Mix) {
    Mix["Yes"] = "YES";
    Mix[Mix["No"] = 0] = "No";
})(Mix || (Mix = {}));
;
console.log(Mix);
console.log(Mix.Yes);
console.log(Mix.No);
// (vi) ==> Reverse Mapping  Enums in typeScripts (Only Numbers) ?
var Color;
(function (Color) {
    Color[Color["Red"] = 0] = "Red";
    Color[Color["Green"] = 1] = "Green";
    Color[Color["Blue"] = 2] = "Blue";
})(Color || (Color = {}));
;
console.log(Color);
console.log(Color[0]);
console.log(Color[1]);
console.log(Color[2]);
// (vii) ==> Functions  Enums in typeScripts ?
var Payment;
(function (Payment) {
    Payment[Payment["Success"] = 0] = "Success";
    Payment[Payment["Failed"] = 1] = "Failed";
})(Payment || (Payment = {}));
;
function check(status) {
    if (status === Payment.Success) {
        return "Payment SuccesFully";
    }
    else {
        return "Payment failed";
    }
}
console.log(check(Payment.Success));
// (viii) ==> Objects  Enums in typeScripts ?
var UserRole;
(function (UserRole) {
    UserRole["Admin"] = "ADMIN";
    UserRole["User"] = "USER";
})(UserRole || (UserRole = {}));
;
var user = { name: "Ganesh", role: UserRole.Admin };
console.log(user);
console.log(user.UserRole);
console.log(user.role);
console.log(user.name);
;
var dir = 0 /* Dir.Up */;
console.log(dir);
var dir = 1 /* Dir.Down */;
console.log(dir);
var dir = 2 /* Dir.Left */;
console.log(dir);
var dir = 3 /* Dir.Right */;
console.log(dir);
// (x) ==> Computed Enums typeScripts ?
var calc;
(function (calc) {
    calc[calc["A"] = 10] = "A";
    calc[calc["B"] = 20] = "B";
    calc[calc["C"] = 25] = "C";
})(calc || (calc = {}));
;
console.log(calc.C);
// (xi) ==> Enum as type typeScripts (Union- Like) ?
var Size;
(function (Size) {
    Size["Small"] = "S";
    Size["Medium"] = "M";
    Size["Large"] = "L";
})(Size || (Size = {}));
;
function selectSize(size) {
    return `Selected Size : ${size}`;
}
console.log(selectSize(Size.Medium));
console.log(selectSize(Size.Small));
console.log(selectSize(Size.Large));
// (xii) ==> keyof typeof (Advanced) ?
(function (Status) {
    Status["Success"] = "SUCCESS";
    Status["Error"] = "ERROR";
})(Status || (Status = {}));
;
var key = "Success";
console.log(key);
// (xiii) ==> Enum Vs Object ?
const Roles = { Admin: "ADMIN", User: "USER" };
var r = "ADMIN";
console.log(r);
