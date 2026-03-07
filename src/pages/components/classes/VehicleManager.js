export default class VehicleManager { //A linked list for storing vehicles
    root = null //The root is initially null

    insert(vehicle) { //Inserts the vehicle by comparing its IDs and placing it in the proper order
        if (this.checkInside(vehicle.id)) {return} //Stops inserting if the vehicle is already inside the linked list
        if (!this.root) {
            this.root = vehicle; //If the list is empty, the vehicle becomes the root
        }
        else if (this.root.id > vehicle.id) { //Checks if the vehicle is right after the root
            vehicle.to = this.root; 
            this.root = vehicle;
        }
        else {
            let current = this.root; //Creates a temporary variable to traverse the list
            while (current.to) { //Traverses the list until there are no more nodes
                if (current.to.id > vehicle.id){break}
                current = current.to;
            }
            if(current.to){vehicle.to = current.to} //Checks if the vehicle is not at the end of the list, and makes the vehicle being inserted point to the rest of the list
            current.to = vehicle;
        }
    }

    delete(id) {
        if (!this.checkInside(id)) {return}
        if (this.root.id === id) {
            this.root = this.root.to; //Checks the root if it is has the ID being deleted
        }
        else{
            let current = this.root; 
            while (current.to) { //Traverses the list until there are no more nodes
                if (current.to.id === id) {
                    current.to = current.to.to; //Changes the node being pointed to the node after
                    break;
                }
                current = current.to; //Goes to the next node
            }
        }
    }

    checkInside(id, check = this.root) {
        if (check === null) {return false} //If the list reaches the end, the ID is not inside
        else if (check.id === id) {return true} //Return true if ID is found
        
        return this.checkInside(id, check.to); //Recurse through each node
    }

    find(id, check = this.root) {
        if (check === null) {return} //If the list reaches the end, the ID is not inside
        else if (check.id === id) {return check} //Return the node if ID is found
        
        return this.find(id, check.to); //Recurse through each node
    }

    toArray(){
        let arr = []; //Empty array to store the vehicles in
        let current = this.root; 
        while(current){ //Loops through each node
            arr.push([current.id, current.make, current.model, current.year, current.licensePlate, current.rentPerDay]);
            current = current.to; //Goes to the next node
        }
        return arr; //Returns the array of vehicles
    }
}