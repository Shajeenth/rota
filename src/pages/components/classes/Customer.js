export default class Customer {
    //Declare all variables for customer class
    name
    phoneNumber
    email
    address
    to

    //Constructor for customer class
    constructor(name, phoneNumber, email, address) {
        this.name = name
        this.phoneNumber = phoneNumber
        this.email = email
        this.address = address
        this.to = null
    }
}
