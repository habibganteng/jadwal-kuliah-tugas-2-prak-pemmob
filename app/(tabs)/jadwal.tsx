import { View, Text, SectionList, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { dataJadwalMingguan, JadwalItem } from "../../data/jadwalMingguan";
import { Colors, Spacing, Radius } from "../../constants/theme";

export default function JadwalScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Jadwal Mingguan</Text>
        <Text style={styles.headerSubtitle}>Jadwal Kuliah Mingguan</Text>
      </View>

      <SectionList
        sections={dataJadwalMingguan}
        keyExtractor={(item) => item.id}
        renderItem={({ item }: { item: JadwalItem }) => (
          <View style={styles.card}>
            <View style={styles.cardLeft}>
              <View style={styles.matkulRow}>
                <Text style={styles.matkulText}>{item.matkul}</Text>
                <View
                  style={[
                    styles.jenisBadge,
                    item.jenis === "Praktikum" && styles.jenisBadgePraktikum,
                  ]}
                >
                  <Text
                    style={[
                      styles.jenisBadgeText,
                      item.jenis === "Praktikum" &&
                        styles.jenisBadgeTextPraktikum,
                    ]}
                  >
                    {item.jenis}
                  </Text>
                </View>
              </View>
              <View style={styles.ruanganRow}>
                <Ionicons
                  name="location-outline"
                  size={13}
                  color={Colors.textSecondary}
                />
                <Text style={styles.ruanganText}>{item.ruangan}</Text>
              </View>
            </View>
            <View style={styles.jamBox}>
              <Text style={styles.jamText}>{item.jamMulai}</Text>
              <Text style={styles.jamDash}>–</Text>
              <Text style={styles.jamText}>{item.jamSelesai}</Text>
            </View>
          </View>
        )}
        // Header tiap section (nama hari) wajib beda gaya dari item biasa
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeaderText}>{section.hari}</Text>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        SectionSeparatorComponent={() => <View style={styles.sectionGap} />}
        stickySectionHeadersEnabled
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    paddingTop: 60,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: { fontSize: 22, fontWeight: "700", color: Colors.text },
  headerSubtitle: { fontSize: 13, color: Colors.textSecondary, marginTop: 2 },
  listContent: { padding: Spacing.lg, paddingBottom: Spacing.xl },
  sectionHeader: {
    backgroundColor: Colors.sectionHeaderBg,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.sm,
    marginBottom: Spacing.sm,
  },
  sectionHeaderText: {
    color: Colors.sectionHeaderText,
    fontWeight: "700",
    fontSize: 14,
    letterSpacing: 0.3,
  },
  card: {
    flexDirection: "row",
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardLeft: { flex: 1 },
  matkulRow: { flexDirection: "row", alignItems: "center", gap: 6, flexWrap: "wrap" },
  matkulText: { fontSize: 14, fontWeight: "700", color: Colors.text },
  jenisBadge: {
    backgroundColor: Colors.badgeBg,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  jenisBadgeText: { fontSize: 10, fontWeight: "700", color: Colors.badgeText },
  jenisBadgePraktikum: { backgroundColor: "#FFF1E0" },
  jenisBadgeTextPraktikum: { color: "#B45309" },
  ruanganRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 4,
  },
  ruanganText: { fontSize: 12, color: Colors.textSecondary },
  jamBox: { alignItems: "center", paddingLeft: Spacing.sm },
  jamText: { fontSize: 13, fontWeight: "600", color: Colors.primary },
  jamDash: { fontSize: 11, color: Colors.textSecondary },
  separator: { height: Spacing.sm },
  sectionGap: { height: Spacing.lg },
});
