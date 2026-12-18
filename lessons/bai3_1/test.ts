// Bài này chạy trên Remix IDE
// Mã nguồn contract được lưu trong Profile.sol

const profileContractSource = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Profile {
    string public name;
    uint public age;

    function setProfile(string memory _name, uint _age) public {
        name = _name;
        age = _age;
    }
}
`;

console.log("Test contract trực tiếp trong Remix IDE.");
console.log("Hãy biên dịch và deploy contract trong Profile.sol.");

export default profileContractSource;
