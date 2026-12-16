"use strict";
var Directions;
(function (Directions) {
    Directions[Directions["East"] = 0] = "East";
    Directions[Directions["West"] = 1] = "West";
    Directions[Directions["North"] = 2] = "North";
    Directions[Directions["South"] = 3] = "South";
})(Directions || (Directions = {}));
function move(direction) {
    console.log(`moving towards ${Directions[direction].toLowerCase()}`);
}
move(Directions.East);
// export {};
