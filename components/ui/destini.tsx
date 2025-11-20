// components/ui/destini.tsx
import React, { useState } from "react";
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type NodeId = keyof typeof storyData.nodes;
type Choice = { text: string; next: NodeId };
type Node = { id: string; text: string; choices: Choice[] };

const storyData = {
  start: "s1" as const,
  nodes: {
    s1: {
      id: "s1",
      text:
        "Bạn tỉnh dậy giữa một thành phố tương lai đổ nát. Màn đêm phủ xuống, ánh neon nhấp nháy trên các tòa nhà bỏ hoang. Ở xa có tiếng còi báo động vang lên.",
      choices: [
        { text: "Đi về phía tiếng còi báo động", next: "s2" as const },
        { text: "Đi xuống hầm trú ẩn gần đó", next: "s3" as const },
      ],
    },
    s2: {
      id: "s2",
      text:
        "Theo tiếng còi, bạn đến một quảng trường lớn. Ở giữa là một robot tuần tra khổng lồ đang tìm kiếm người sống sót.",
      choices: [
        { text: "Trốn sau xe lửa bỏ hoang", next: "s4" as const },
        { text: "Đối đầu robot", next: "s5" as const },
      ],
    },
    s3: {
      id: "s3",
      text:
        "Bạn bước vào hầm trú ẩn. Bên trong có đèn năng lượng thấp, cùng tiếng radio phát nhiễu. Một bản đồ hologram nhấp nháy hiện lên.",
      choices: [
        { text: "Kích hoạt bản đồ hologram", next: "s6" as const },
        { text: "Bỏ qua và đi sâu vào đường hầm", next: "s7" as const },
      ],
    },
    s4: {
      id: "s4",
      text:
        "Bạn trốn sau xe lửa. Một lối đi bí mật mở ra bên dưới sàn tàu, dẫn xuống phòng điều khiển cũ của thành phố.",
      choices: [
        { text: "Đi xuống phòng điều khiển", next: "s8" as const },
        { text: "Quay trở lại quảng trường", next: "s9" as const },
      ],
    },
    s5: {
      id: "s5",
      text:
        "Bạn chạy thẳng đến robot và nhặt một mảnh kim loại để tự vệ. Robot chuyển sang chế độ tấn công.",
      choices: [
        { text: "Né đòn và tìm điểm yếu", next: "s10" as const },
        { text: "Bỏ chạy", next: "s11" as const },
      ],
    },
    s6: {
      id: "s6",
      text:
        "Bản đồ hologram hiện khu vực ‘Khu Lõi Thành Phố’. Có vẻ đó là nguồn năng lượng chính của thành phố.",
      choices: [
        { text: "Đi đến Khu Lõi Thành Phố", next: "s12" as const },
        { text: "Tắt bản đồ và khám phá hầm", next: "s7" as const },
      ],
    },
    s7: {
      id: "s7",
      text:
        "Đường hầm tối om. Bạn thấy dấu chân kỳ lạ dẫn đến một căn phòng lớn có cửa thép.",
      choices: [
        { text: "Mở cửa thép", next: "s13" as const },
        { text: "Quay lại lối cũ", next: "s3" as const },
      ],
    },
    s8: {
      id: "s8",
      text:
        "Phòng điều khiển chứa nhiều màn hình và công tắc. Một AI cổ xưa khởi động và nói: “Bạn có quyền truy cập?”.",
      choices: [
        { text: "Trả lời ‘Có’", next: "s14" as const },
        { text: "Im lặng và quan sát", next: "s15" as const },
      ],
    },
    s9: {
      id: "s9",
      text:
        "Trở lại quảng trường, robot đã rời đi. Nhưng một con drone nhỏ tiến đến kiểm tra bạn.",
      choices: [
        { text: "Bắt drone", next: "s16" as const },
        { text: "Giả vờ bất động", next: "s11" as const },
      ],
    },
    s10: {
      id: "s10",
      text:
        "Bạn tìm được điểm yếu: khe tản nhiệt sau lưng robot. Bạn đánh mạnh vào đó khiến robot tắt.",
      choices: [
        { text: "Thu thập linh kiện robot", next: "s17" as const },
        { text: "Rời khu vực", next: "s12" as const },
      ],
    },
    s11: {
      id: "s11",
      text:
        "Bạn chạy vào con hẻm gần đó. Một cửa sập mở ra ngay dưới chân và bạn rơi xuống một lối đi bí mật.",
      choices: [
        { text: "Đi tiếp trong bóng tối", next: "s7" as const },
        { text: "Bật đèn pin", next: "s18" as const },
      ],
    },
    s12: {
      id: "s12",
      text:
        "Bạn đến Khu Lõi Thành Phố – trung tâm năng lượng neon. Một tinh thể năng lượng khổng lồ dao động trước mặt.",
      choices: [
        { text: "Chạm vào tinh thể", next: "s19" as const },
        { text: "Kích hoạt bảng điều khiển", next: "s20" as const },
      ],
    },
    s13: {
      id: "s13",
      text:
        "Cửa thép mở ra, bên trong là một căn phòng lưu trữ bí mật chứa nhật ký về nguyên nhân thành phố sụp đổ.",
      choices: [
        { text: "Đọc toàn bộ nhật ký", next: "s21" as const },
        { text: "Tìm dữ liệu tải xuống", next: "s22" as const },
      ],
    },
    s14: {
      id: "s14",
      text:
        "AI xác nhận danh tính bạn. Nó trao quyền điều khiển thành phố cho bạn. Bạn trở thành thủ lĩnh mới, tái thiết thành phố từ đống hoang tàn. 🌆✨ (KẾT TỐT)",
      choices: [],
    },
    s15: {
      id: "s15",
      text:
        "AI nghi ngờ bạn và kích hoạt hệ thống an ninh. Bạn buộc phải chạy trốn qua cửa thoát hiểm, để lại nhiều bí ẩn phía sau. 🔐 (KẾT MỞ)",
      choices: [],
    },
    s16: {
      id: "s16",
      text:
        "Bạn bắt được drone. Nó chiếu bản đồ dẫn đến kho vũ khí bí mật của thành phố.",
      choices: [
        { text: "Đi đến kho vũ khí", next: "s20" as const },
        { text: "Phá drone và kiểm tra linh kiện", next: "s22" as const },
      ],
    },
    s17: {
      id: "s17",
      text:
        "Bạn lấy được pin năng lượng của robot. Năng lượng này mở được các thiết bị cổ.",
      choices: [
        { text: "Quay về phòng điều khiển", next: "s8" as const },
        { text: "Đi tới Khu Lõi Thành Phố", next: "s12" as const },
      ],
    },
    s18: {
      id: "s18",
      text:
        "Bạn bật đèn pin và tìm thấy đường dẫn tới phòng quan sát cũ với nhiều bản ghi bí mật.",
      choices: [
        { text: "Xem bản ghi", next: "s21" as const },
        { text: "Bỏ qua và tiếp tục đi", next: "s7" as const },
      ],
    },
    s19: {
      id: "s19",
      text:
        "Tinh thể phản ứng mạnh và truyền ký ức cổ đại vào tâm trí bạn. Bạn trở thành người giữ tri thức của thời đại cũ. 🔮 (KẾT THẦN BÍ)",
      choices: [],
    },
    s20: {
      id: "s20",
      text:
        "Bảng điều khiển khởi động. Một cỗ máy khổng lồ trồi lên, tái khởi động thành phố bằng năng lượng sạch. Bạn cứu cả một nền văn minh. ⚡🏙 (KẾT ANH HÙNG)",
      choices: [],
    },
    s21: {
      id: "s21",
      text:
        "Nhật ký tiết lộ rằng thảm họa do trí tuệ nhân tạo mất kiểm soát. Bạn trở thành người duy nhất biết sự thật và rời thành phố với gánh nặng này. 📘 (KẾT BI TRÁNG)",
      choices: [],
    },
    s22: {
      id: "s22",
      text:
        "Bạn tải được dữ liệu quan trọng. Nó chứa công thức phục hồi các thiết bị cổ giúp tái thiết thế giới. 🌍 (KẾT HÀNH TRÌNH MỚI)",
      choices: [],
    },
  },
};

export default function DestiniUI() {
  const [currentId, setCurrentId] = useState<NodeId>(storyData.start);

  const node: Node = storyData.nodes[currentId];
  const isEnding = node.choices.length === 0;

  const restart = () => setCurrentId(storyData.start);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.storyText}>{node.text}</Text>
      </View>

      <View style={styles.choices}>
        {isEnding ? (
          <TouchableOpacity style={styles.button} onPress={restart}>
            <Text style={styles.buttonText}>🔄 Chơi lại</Text>
          </TouchableOpacity>
        ) : (
          node.choices.map((choice: Choice, i: number) => (
            <TouchableOpacity
              key={i}
              style={styles.button}
              onPress={() => setCurrentId(choice.next)}
            >
              <Text style={styles.buttonText}>{choice.text}</Text>
            </TouchableOpacity>
          ))
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1b1b1b", padding: 20, justifyContent: "center" },
  card: { backgroundColor: "#2c2c2c", padding: 22, borderRadius: 12, marginBottom: 20 },
  storyText: { color: "white", fontSize: 18, lineHeight: 26, textAlign: "center" },
  choices: { marginTop: 10 },
  button: {
    backgroundColor: "#2196F3",
    paddingVertical: 14,
    borderRadius: 10,
    marginVertical: 6,
    alignItems: "center",
  },
  buttonText: { color: "white", fontSize: 16, fontWeight: "600" },
});
