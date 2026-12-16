enum Directions{
    East,
    West,
    North,
    South
}

function move(direction:Directions){
    console.log(`moving towards ${Directions[direction].toLowerCase()}`);
}
move(Directions.East);

export {};