import { ScrollView, View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { dataMataKuliah } from "../../data/mataKuliah";
import { dataJadwalMingguan } from "../../data/jadwalMingguan";
import { Colors, Spacing, Radius, Fonts } from "../../constants/theme";

const HARI_LIST = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

function getSapaan() {
  const jam = new Date().getHours();
  if (jam < 11) return "Selamat pagi";
  if (jam < 15) return "Selamat siang";
  if (jam < 18) return "Selamat sore";
  return "Selamat malam";
}

export default function RingkasanScreen() {
  const hariIni = HARI_LIST[new Date().getDay()];
  const jadwalHariIni = dataJadwalMingguan.find((s) => s.hari === hariIni);
  const jumlahKelasHariIni = jadwalHariIni?.data.length ?? 0;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[Colors.gradientStart, Colors.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Text style={styles.sapaanText}>
          {getSapaan()}, Habib 👋
        </Text>
        <Text style={styles.headerTitle}>Jadwal Kuliah</Text>
        <View style={styles.headerInfoRow}>
          <Ionicons name="calendar" size={14} color="#FFFFFF" />
          <Text style={styles.headerSubtitle}>
            {hariIni} ·{" "}
            {jumlahKelasHariIni > 0
              ? `${jumlahKelasHariIni} kelas terjadwal hari ini`
              : "Tidak ada kelas hari ini"}
          </Text>
        </View>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionLabel}>Mata Kuliah Semester Ini</Text>

        {/* Render data statis menggunakan .map() */}
        {dataMataKuliah.map((mk) => (
          <View key={mk.id} style={styles.card}>
            <View style={[styles.colorBar, { backgroundColor: mk.warna }]} />
            <View style={styles.cardContent}>
              <Text style={styles.matkulNama}>{mk.nama}</Text>
              <View style={styles.metaRow}>
                <View style={[styles.badge, { backgroundColor: mk.warna + "1A" }]}>
                  <Text style={[styles.badgeText, { color: mk.warna }]}>
                    {mk.kode}
                  </Text>
                </View>
                <View style={[styles.badge, { backgroundColor: mk.warna + "1A" }]}>
                  <Text style={[styles.badgeText, { color: mk.warna }]}>
                    {mk.sks} SKS
                  </Text>
                </View>
              </View>
              <View style={styles.dosenRow}>
                <Ionicons name="person-circle" size={18} color={mk.warna} />
                <Text style={styles.dosenText}>{mk.dosen}</Text>
              </View>
            </View>
          </View>
        ))}

        <Text style={styles.footerNote}>
          Total {dataMataKuliah.length} mata kuliah ·{" "}
          {dataMataKuliah.reduce((acc, mk) => acc + mk.sks, 0)} SKS
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    paddingTop: 60,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
    borderBottomLeftRadius: Radius.lg,
    borderBottomRightRadius: Radius.lg,
    alignItems: "center",
  },
  sapaanText: {
    fontFamily: Fonts.medium,
    fontSize: 14,
    color: "rgba(255,255,255,0.9)",
    marginBottom: 2,
  },
  headerTitle: {
    fontFamily: Fonts.bold,
    fontSize: 24,
    color: "#FFFFFF",
    textAlign: "center",
  },
  headerInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: Spacing.sm,
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radius.sm,
  },
  headerSubtitle: {
    fontFamily: Fonts.medium,
    fontSize: 12,
    color: "#FFFFFF",
  },
  listContent: { padding: Spacing.lg, paddingTop: Spacing.xl, paddingBottom: Spacing.xl },
  sectionLabel: {
    fontFamily: Fonts.semiBold,
    fontSize: 13,
    color: Colors.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: Spacing.lg,
    textAlign: "center",
  },
  card: {
    flexDirection: "row",
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    marginBottom: Spacing.lg,
    overflow: "hidden",
    shadowColor: "#1A1D23",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  colorBar: { width: 8 },
  cardContent: { flex: 1, padding: Spacing.lg },
  matkulNama: { fontFamily: Fonts.bold, fontSize: 16, color: Colors.text },
  metaRow: { flexDirection: "row", gap: Spacing.sm, marginTop: Spacing.md },
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 5,
    borderRadius: Radius.sm,
  },
  badgeText: { fontFamily: Fonts.semiBold, fontSize: 12 },
  dosenRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: Spacing.md,
  },
  dosenText: { fontFamily: Fonts.regular, fontSize: 13, color: Colors.textSecondary },
  footerNote: {
    fontFamily: Fonts.medium,
    textAlign: "center",
    color: Colors.textSecondary,
    fontSize: 12,
    marginTop: Spacing.sm,
  },
});