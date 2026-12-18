// Bài này chạy trên Remix IDE
// Mã nguồn contract được lưu trong VotingEligibility.sol

const votingEligibilityContractSource = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract VotingEligibility {
    address public owner;
    uint public minAge = 18;

    constructor() {
        owner = msg.sender;
    }

    function checkEligibility(uint age) public view returns (bool) {
        if (age >= minAge) {
            return true;
        } else {
            return false;
        }
    }

    function updateMinAge(uint newMinAge) public {
        require(msg.sender == owner, "Chi nguoi deploy moi duoc cap nhat minAge");
        minAge = newMinAge;
    }
}
`;

console.log("Test contract VotingEligibility trực tiếp trong Remix IDE.");
console.log("Hãy biên dịch và deploy contract trong VotingEligibility.sol.");

export default votingEligibilityContractSource;
