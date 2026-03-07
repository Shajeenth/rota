export default class CustomerManager {
    root = null

    insert(customer) { //Inserts the customer by comparing its names and placing it in the proper order
        if (this.checkInside(customer.name)) {return} //Stops inserting if the customer is already inside the linked list
        if (!this.root) {
            this.root = customer; //If the list is empty, the customer becomes the root
        }
        else if (this.root.name > customer.name) { //Checks if the customer is right after the root
            customer.to = this.root;
            this.root = customer;
        }
        else {
            let current = this.root; //Creates a temporary variable to traverse the list
            while (current.to) { //Traverses the list until there are no more nodes
                if (current.to.name > customer.name){break}
                current = current.to;
            }
            if(current.to){customer.to = current.to} //Checks if the customer is not at the end of the list, and makes the customer being inserted point to the rest of the list
            current.to = customer; 
        }
    }

    delete(name) {
        if (!this.checkInside(name)) {return}
        if (this.root.name === name) {
            this.root = this.root.to; //Checks the root if it is has the name being deleted
        }
        else{
            let current = this.root;
            while (current.to) { //Traverses the list until there are no more nodes
                if (current.to.name === name) {
                    current.to = current.to.to; //Changes the node being pointed to the node after
                    break;
                }
                current = current.to; //Goes to the next node  
            }
        }
    }

    checkInside(name, check = this.root) {
        if (check === null) {return false} //If the list reaches the end, the name is not inside
        else if (check.name === name) {return true} //Return true if name is found
        
        return this.checkInside(name, check.to); //Recurse through each node
    }

    find(name, check = this.root) {
        if (check === null) { //If the list reaches the end, the name is not inside
            return
        }
        else if (check.name === name) { //Return the properties of the node if name is found
            return [check.name, check.phoneNumber, check.email, check.address]
        }
        
        return this.find(name, check.to); //Recurse through each node
    }

    toArray(){
        let arr = []; //Empty array to store the customers in
        let current = this.root;
        while(current){
            arr.push([current.name, current.phoneNumber, current.email, current.address]); //Pushes the properties of each node into the array
            current = current.to; //Goes to the next node
        }
        return arr; //Returns the array of customers
    }
}