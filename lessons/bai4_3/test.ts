// Bài này chạy trên Remix IDE
// Không cần kiểm thử bằng TypeScript

console.log("Bài 4.3 - Test trực tiếp trong Remix:");
console.log("1. Deploy Voting bằng tài khoản owner.");
console.log("2. Owner gọi addCandidate('Candidate A') và addCandidate('Candidate B').");
console.log("3. Dùng tài khoản người dùng gọi vote(0).");
console.log("4. Kiểm tra event Voted và voteCount của ứng viên bằng getCandidate(0).");
console.log("5. Dùng cùng tài khoản thử vote lần nữa để xác nhận bị từ chối.");
console.log("6. Dùng tài khoản B vote ứng viên khác để kiểm tra quy tắc vote mỗi người 1 lần.");
console.log("7. Chuyển tài khoản khác gọi addCandidate để xác nhận chỉ owner được tạo ứng viên.");
