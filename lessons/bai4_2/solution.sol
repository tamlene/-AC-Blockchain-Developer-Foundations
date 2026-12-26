// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract StudentRegistryV2 {
    struct Student {
        string name;
        uint age;
        bool isRegistered;
    }

    address public owner;
    mapping(address => Student) private students;

    event StudentRegistered(address indexed studentAddress, string name, uint age);

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can register students");
        _;
    }

    function registerStudent(address studentAddress, string memory name, uint age)
        public
        onlyOwner
    {
        require(!students[studentAddress].isRegistered, "Student already registered");

        students[studentAddress] = Student({
            name: name,
            age: age,
            isRegistered: true
        });

        emit StudentRegistered(studentAddress, name, age);
    }

    function getStudent(address studentAddress)
        public
        view
        returns (string memory name, uint age, bool isRegistered)
    {
        Student memory student = students[studentAddress];
        return (student.name, student.age, student.isRegistered);
    }

    function isStudentRegistered(address studentAddress) public view returns (bool) {
        return students[studentAddress].isRegistered;
    }
}
