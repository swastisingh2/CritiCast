import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  SafeAreaView,
} from 'react-native';

// Sky blue theme (same as web)
const colors = {
  sky50: '#f0f9ff',
  sky100: '#e0f2fe',
  sky200: '#bae6fd',
  sky300: '#7dd3fc',
  sky500: '#0ea5e9',
  sky600: '#0284c7',
  sky700: '#0369a1',
  sky800: '#075985',
  sky900: '#0c4a6e',
  white: '#ffffff',
  text: '#0c4a6e',
  textMuted: '#0369a1',
  textSubtle: '#64748b',
  border: '#bae6fd',
};

const placeholderMovies = [
  { title: 'Inception', year: '2010', rating: '8.8' },
  { title: 'The Shawshank Redemption', year: '1994', rating: '9.3' },
  { title: 'Interstellar', year: '2014', rating: '8.7' },
];

export default function App() {
  const isDark = useColorScheme() === 'dark';
  const bg = isDark ? colors.sky900 : colors.sky50;
  const cardBg = isDark ? colors.sky800 : colors.white;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: bg }]} edges={['top']}>
      <StatusBar style="dark" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>
            Criti<Text style={styles.logoAccent}>Cast</Text>
          </Text>
          <View style={styles.nav}>
            <TouchableOpacity>
              <Text style={styles.navLink}>Sign in</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnPrimary}>
              <Text style={styles.btnPrimaryText}>Get started</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Hero */}
        <View style={[styles.hero, { backgroundColor: isDark ? colors.sky800 : colors.sky100 }]}>
          <Text style={styles.heroTitle}>
            Your take on every{' '}
            <Text style={styles.heroAccent}>movie</Text>
          </Text>
          <Text style={styles.heroSubtitle}>
            Share reviews, discover what others think, and find your next watch.
            AI-powered insights and real community ratings.
          </Text>
          <View style={styles.heroActions}>
            <TouchableOpacity style={styles.btnPrimary}>
              <Text style={styles.btnPrimaryText}>Browse movies</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btnGhost, { borderColor: colors.sky300 }]}>
              <Text style={[styles.btnGhostText, { color: colors.sky600 }]}>
                Trending reviews
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Section */}
        <Text style={styles.sectionTitle}>Popular this week</Text>
        <View style={styles.cardGrid}>
          {placeholderMovies.map((movie) => (
            <View key={movie.title} style={[styles.card, { backgroundColor: cardBg }]}>
              <View style={styles.cardPoster}>
                <Text style={styles.cardPosterEmoji}>🎬</Text>
              </View>
              <Text style={styles.cardTitle}>{movie.title}</Text>
              <Text style={styles.cardMeta}>{movie.year} · ★ {movie.rating}</Text>
            </View>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            CritiCast — AI-powered movie reviews
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  logo: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
  },
  logoAccent: {
    color: colors.sky500,
  },
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  navLink: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.textMuted,
  },
  btnPrimary: {
    backgroundColor: colors.sky500,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 12,
  },
  btnPrimaryText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '600',
  },
  btnGhost: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 12,
    borderWidth: 1,
  },
  btnGhostText: {
    fontSize: 15,
    fontWeight: '600',
  },
  hero: {
    marginHorizontal: 16,
    marginTop: 24,
    paddingVertical: 40,
    paddingHorizontal: 24,
    borderRadius: 24,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 12,
  },
  heroAccent: {
    color: colors.sky500,
  },
  heroSubtitle: {
    fontSize: 16,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: 340,
    marginBottom: 24,
  },
  heroActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    marginHorizontal: 20,
    marginTop: 32,
    marginBottom: 16,
  },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 14,
    justifyContent: 'space-between',
  },
  card: {
    width: '47%',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardPoster: {
    width: '100%',
    aspectRatio: 2 / 3,
    backgroundColor: colors.sky100,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  cardPosterEmoji: {
    fontSize: 40,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  cardMeta: {
    fontSize: 13,
    color: colors.textSubtle,
  },
  footer: {
    marginTop: 40,
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 13,
    color: colors.textSubtle,
  },
});
