// 1 ==> TypeScripts Enums in Js ?

// (i) ==> Basic Enums in typeScripts ?

enum Direction { Up, Down, Left, Right };
var move: Direction = Direction.Up;
console.log(move);
var move: Direction = Direction.Down;
console.log(move);
var move: Direction = Direction.Left;
console.log(move);
var move: Direction = Direction.Right;
console.log(move);


// (ii) ==> Custom Number Enums in typeScripts ?

enum Status { Success = 1, Error = 2, Pending = 3 };
console.log(Status);
console.log(Status.Success);
console.log(Status.Error);
console.log(Status.Pending);


// (iii) ==> Auto Increment  Enums in typeScripts ?

enum OrderStatus { Placed = 1, Shipped, Delivered };
console.log(OrderStatus);
console.log(OrderStatus.Placed);
console.log(OrderStatus.Shipped);
console.log(OrderStatus.Delivered);


// (iv) ==> String  Enums in typeScripts ?

enum Role { Admin = "Admin", User = "User" };
console.log(Role.Admin);
console.log(Role.User);


// (v) ==> HetroGeneous  Enums in typeScripts (Mix of Types) ?

enum Mix { Yes = "YES", No = 0 };
console.log(Mix);
console.log(Mix.Yes);
console.log(Mix.No);


// (vi) ==> Reverse Mapping  Enums in typeScripts (Only Numbers) ?

enum Color { Red, Green, Blue };
console.log(Color);
console.log(Color[0]);
console.log(Color[1]);
console.log(Color[2]);


// (vii) ==> Functions  Enums in typeScripts ?

enum Payment { Success, Failed };
function check(status: Payment) {
    if (status === Payment.Success) {
        return "Payment SuccesFully";
    }
    else {
        return "Payment failed";
    }

}
console.log(check(Payment.Success));



// (viii) ==> Objects  Enums in typeScripts ?

enum UserRole { Admin = "ADMIN", User = "USER" };
var user = { name: "Ganesh", role: UserRole.Admin };
console.log(user);
console.log(user.UserRole);
console.log(user.role);
console.log(user.name);


// (ix) ==> Const  Enums in typeScripts (Performance optimization) ?

const enum Dir { Up, Down, Left, Right };
var dir = Dir.Up;
console.log(dir);
var dir = Dir.Down;
console.log(dir);
var dir = Dir.Left;
console.log(dir);
var dir = Dir.Right;
console.log(dir);


// (x) ==> Computed Enums typeScripts ?

enum calc { A = 10, B = A * 2, C = B + 5 };
console.log(calc.C);


// (xi) ==> Enum as type typeScripts (Union- Like) ?

enum Size { Small = "S", Medium = "M", Large = "L" };
function selectSize(size: Size) {
    return `Selected Size : ${size}`;
}
console.log(selectSize(Size.Medium));
console.log(selectSize(Size.Small));
console.log(selectSize(Size.Large));


// (xii) ==> keyof typeof (Advanced) ?

enum Status { Success = "SUCCESS", Error = "ERROR" };
type StatusKeys = keyof typeof Status;
var key: StatusKeys = "Success";
console.log(key);


// (xiii) ==> Enum Vs Object ?

const Roles = { Admin: "ADMIN", User: "USER" } as const;
type Role = typeof Roles[keyof typeof Roles];
var r: Role = "ADMIN";
console.log(r)