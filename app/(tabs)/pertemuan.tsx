import { useState } from "react";
import { View, Text, FlatList, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { dataPertemuan, Pertemuan } from "../../data/pertemuan";
import { dataMataKuliah } from "../../data/mataKuliah";
import { Colors, Spacing, Radius, Fonts } from "../../constants/theme";

function warnaMatkul(nama: string) {
  return dataMataKuliah.find((mk) => mk.nama === nama)?.warna ?? Colors.primary;
}

export default function PertemuanScreen() {
  // Toggle ini hanya untuk mendemonstrasikan ListEmptyComponent saat data kosong
  const [tampilkanData, setTampilkanData] = useState(true);
  const data = tampilkanData ? dataPertemuan : [];

  const renderItem = ({ item }: { item: Pertemuan }) => {
    const warna = warnaMatkul(item.matkul);
    return (
      <View style={styles.card}>
        <View style={[styles.pertemuanBadge, { backgroundColor: warna }]}>
          <Text style={styles.pertemuanBadgeText}>{item.pertemuanKe}</Text>
        </View>
        <View style={styles.cardBody}>
          <Text style={styles.matkulText}>
            {item.matkul} — Pertemuan {item.pertemuanKe}
          </Text>
          <Text style={styles.topikText}>{item.topik}</Text>
          <View style={styles.tanggalRow}>
            <Ionicons name="calendar" size={14} color={warna} />
            <Text style={[styles.tanggalText, { color: warna }]}>
              {item.tanggal}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[Colors.gradientStart, Colors.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Daftar Pertemuan</Text>
        <Pressable
          onPress={() => setTampilkanData((prev) => !prev)}
          style={styles.toggleButton}
        >
          <Text style={styles.toggleButtonText}>
            {tampilkanData ? "Lihat Kosong" : "Tampilkan Data"}
          </Text>
        </Pressable>
      </LinearGradient>

      <FlatList
        data={data}
        renderItem={renderItem}
        // keyExtractor: menghasilkan key unik per item pertemuan
        keyExtractor={(item) => item.id}
        // ItemSeparatorComponent: pemisah visual antar item
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        // ListHeaderComponent: judul halaman di atas daftar
        ListHeaderComponent={() => (
          <View style={styles.listHeader}>
            <Text style={styles.listHeaderTitle}>Total Pertemuan</Text>
            <Text style={styles.listHeaderSubtitle}>
              {dataPertemuan.length} pertemuan · Semester Ganjil 2025/2026
            </Text>
          </View>
        )}
        // ListEmptyComponent: tampilan saat data pertemuan kosong
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIconCircle}>
              <Ionicons
                name="calendar-clear"
                size={40}
                color={Colors.primary}
              />
            </View>
            <Text style={styles.emptyTitle}>Belum Ada Pertemuan</Text>
            <Text style={styles.emptyText}>
              Yah, sepertinya jadwal pertemuan masih kosong nih
            </Text>
          </View>
        )}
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
    borderBottomLeftRadius: Radius.lg,
    borderBottomRightRadius: Radius.lg,
    alignItems: "center",
    gap: Spacing.sm,
  },
  headerTitle: { fontFamily: Fonts.bold, fontSize: 22, color: "#FFFFFF" },
  toggleButton: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radius.sm,
  },
  toggleButtonText: {
    fontFamily: Fonts.semiBold,
    fontSize: 11,
    color: "#FFFFFF",
  },
  listContent: { padding: Spacing.lg, paddingBottom: Spacing.xl, flexGrow: 1 },
  listHeader: { marginBottom: Spacing.lg, alignItems: "center" },
  listHeaderTitle: {
    fontFamily: Fonts.semiBold,
    fontSize: 13,
    color: Colors.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  listHeaderSubtitle: {
    fontFamily: Fonts.regular,
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  card: {
    flexDirection: "row",
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    gap: Spacing.md,
    shadowColor: "#1A1D23",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 2,
  },
  pertemuanBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  pertemuanBadgeText: { color: "#fff", fontFamily: Fonts.bold, fontSize: 14 },
  cardBody: { flex: 1 },
  matkulText: { fontFamily: Fonts.bold, fontSize: 14, color: Colors.text },
  topikText: {
    fontFamily: Fonts.regular,
    fontSize: 13,
    color: Colors.text,
    marginTop: 4,
  },
  tanggalRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: Spacing.sm,
  },
  tanggalText: { fontFamily: Fonts.semiBold, fontSize: 12 },
  separator: { height: Spacing.md },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 70,
    gap: Spacing.sm,
  },
  emptyIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.badgeBg,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  emptyTitle: { fontFamily: Fonts.bold, fontSize: 16, color: Colors.text },
  emptyText: {
    fontFamily: Fonts.regular,
    color: Colors.textSecondary,
    fontSize: 13,
    textAlign: "center",
  },
});