// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract StudentRegistry {
    struct Student {
        string name;
        uint age;
        bool isRegistered;
    }

    mapping(address => Student) private students;

    function register(string memory name, uint age) public {
        students[msg.sender] = Student({
            name: name,
            age: age,
            isRegistered: true
        });
    }

    function getStudent(address user)
        public
        view
        returns (string memory name, uint age, bool registered)
    {
        Student memory student = students[user];
        return (student.name, student.age, student.isRegistered);
    }

    function isStudentRegistered(address user) public view returns (bool) {
        return students[user].isRegistered;
    }
}
