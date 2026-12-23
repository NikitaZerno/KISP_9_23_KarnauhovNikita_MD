
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';

const games = [
  { name: 'CS2', icon: '🎯', color: '#e5a13b' },
  { name: 'Dota 2', icon: '⚔️', color: '#e34b4b' },
  { name: 'Valorant', icon: '🔥', color: '#ff526b' },
  { name: 'Fortnite', icon: '🏆', color: '#6595ff' },
];

const initialPlayers = [
  {
    id: 1,
    name: 'Shadow',
    game: 'CS2',
    rank: 'Gold Nova',
    description: 'Ищу команду для рейтинговых игр',
    status: 'Онлайн',
    role: 'Rifler',
  },
  {
    id: 2,
    name: 'NightWolf',
    game: 'Dota 2',
    rank: '3500 MMR',
    description: 'Ищу игроков для вечерних каток',
    status: 'Онлайн',
    role: 'Carry',
  },
  {
    id: 3,
    name: 'Phoenix',
    game: 'Valorant',
    rank: 'Diamond',
    description: 'Нужна команда для совместной игры',
    status: 'Онлайн',
    role: 'Duelist',
  },
  {
    id: 4,
    name: 'Storm',
    game: 'Fortnite',
    rank: 'Champion',
    description: 'Ищу напарника для дуо',
    status: 'Онлайн',
    role: 'Duo',
  },
];

export default function HomeScreen() {
  const [selectedGame, setSelectedGame] = useState('Все');
  const [search, setSearch] = useState('');
  const [favorites, setFavorites] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState('Главная');

  const filteredPlayers = initialPlayers.filter((player) => {
    const matchesGame =
      selectedGame === 'Все' || player.game === selectedGame;

    const matchesSearch =
      player.name.toLowerCase().includes(search.toLowerCase()) ||
      player.game.toLowerCase().includes(search.toLowerCase());

    return matchesGame && matchesSearch;
  });

  const toggleFavorite = (id: number) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>
              GAME<Text style={styles.logoAccent}>MATE</Text>
            </Text>
            <Text style={styles.subtitle}>Найди свою команду</Text>
          </View>
          <Text style={styles.headerIcon}>🎮</Text>
        </View>

        <View style={styles.welcomeBlock}>
          <Text style={styles.welcome}>Привет, игрок! 👋</Text>
          <Text style={styles.mainTitle}>
            Найди напарника
            {'\n'}для победы
          </Text>
          <Text style={styles.welcomeDescription}>
            Тысячи игроков уже ищут свою команду.
          </Text>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Найти игрока или игру..."
            placeholderTextColor="#77798b"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Выбери игру</Text>
          <Text style={styles.sectionSmall}>4 игры</Text>
        </View>

        <View style={styles.gamesGrid}>
          {games.map((game) => (
            <TouchableOpacity
              key={game.name}
              style={[
                styles.gameCard,
                selectedGame === game.name && styles.gameSelected,
              ]}
              onPress={() =>
                setSelectedGame(
                  selectedGame === game.name ? 'Все' : game.name
                )
              }
              activeOpacity={0.8}
            >
              <Text style={styles.gameIcon}>{game.icon}</Text>
              <Text style={styles.gameName}>{game.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Игроки онлайн</Text>
          <Text style={styles.onlineLabel}>● Сейчас ищут</Text>
        </View>

        {filteredPlayers.length === 0 ? (
          <Text style={styles.emptyText}>
            Игроки не найдены. Попробуй другой запрос.
          </Text>
        ) : (
          filteredPlayers.map((player) => (
            <View style={styles.playerCard} key={player.id}>
              <View style={styles.playerTop}>
                <View style={styles.playerAvatar}>
                  <Text style={styles.avatarLetter}>
                    {player.name[0]}
                  </Text>
                </View>

                <View style={styles.playerInfo}>
                  <Text style={styles.playerName}>{player.name}</Text>
                  <Text style={styles.playerGame}>
                    {player.game} · {player.rank}
                  </Text>
                </View>

                <TouchableOpacity
                  onPress={() => toggleFavorite(player.id)}
                  style={styles.favoriteButton}
                >
                  <Text style={styles.favoriteIcon}>
                    {favorites.includes(player.id) ? '❤️' : '♡'}
                  </Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.playerDescription}>
                {player.description}
              </Text>

              <View style={styles.playerTags}>
                <Text style={styles.playerTag}>🎧 {player.role}</Text>
                <Text style={styles.playerTag}>● {player.status}</Text>
              </View>

              <TouchableOpacity style={styles.profileButton}>
                <Text style={styles.profileButtonText}>
                  Посмотреть профиль →
                </Text>
              </TouchableOpacity>
            </View>
          ))
        )}

        <View style={styles.bottomSpace} />
      </ScrollView>

      <View style={styles.navigation}>
        {[
          { name: 'Главная', icon: '⌂' },
          { name: 'Поиск', icon: '⌕' },
          { name: 'Команды', icon: '♙' },
          { name: 'Профиль', icon: '☺' },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.name}
            style={styles.navItem}
            onPress={() => setActiveTab(tab.name)}
          >
            <Text
              style={[
                styles.navIcon,
                activeTab === tab.name && styles.navActive,
              ]}
            >
              {tab.icon}
            </Text>
            <Text
              style={[
                styles.navText,
                activeTab === tab.name && styles.navActive,
              ]}
            >
              {tab.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0c0d14',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    color: '#ffffff',
    fontSize: 25,
    fontWeight: '900',
    letterSpacing: 1,
  },
  logoAccent: {
    color: '#9165ff',
  },
  subtitle: {
    color: '#77798b',
    fontSize: 12,
    marginTop: 3,
  },
  headerIcon: {
    fontSize: 26,
    backgroundColor: '#202033',
    padding: 10,
    borderRadius: 15,
  },
  welcomeBlock: {
    marginHorizontal: 20,
    marginTop: 30,
  },
  welcome: {
    color: '#a5a5b7',
    fontSize: 15,
  },
  mainTitle: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: '900',
    marginTop: 12,
    lineHeight: 38,
  },
  welcomeDescription: {
    color: '#85869a',
    fontSize: 13,
    marginTop: 10,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#191a29',
    marginHorizontal: 20,
    marginTop: 25,
    borderRadius: 13,
    paddingHorizontal: 14,
    height: 52,
    borderWidth: 1,
    borderColor: '#29283c',
  },
  searchIcon: {
    color: '#a98aff',
    fontSize: 27,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#ffffff',
    fontSize: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 30,
    marginHorizontal: 20,
    marginBottom: 15,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 19,
    fontWeight: '800',
  },
  sectionSmall: {
    color: '#77798b',
    fontSize: 12,
  },
  gamesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  gameCard: {
    width: '48%',
    backgroundColor: '#191a29',
    borderRadius: 15,
    padding: 17,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#29283c',
  },
  gameSelected: {
    borderColor: '#9165ff',
    backgroundColor: '#24203b',
  },
  gameIcon: {
    fontSize: 29,
  },
  gameName: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 15,
    marginTop: 10,
  },
  onlineLabel: {
    color: '#54d69a',
    fontSize: 11,
  },
  playerCard: {
    backgroundColor: '#191a29',
    borderRadius: 17,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#29283c',
  },
  playerTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  playerAvatar: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#393052',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {
    color: '#c3a9ff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  playerInfo: {
    marginLeft: 12,
    flex: 1,
  },
  playerName: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  playerGame: {
    color: '#9999ac',
    fontSize: 12,
    marginTop: 4,
  },
  favoriteButton: {
    padding: 7,
  },
  favoriteIcon: {
    color: '#ffffff',
    fontSize: 22,
  },
  playerDescription: {
    color: '#b0b0c0',
    fontSize: 13,
    marginTop: 15,
  },
  playerTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 13,
    gap: 8,
  },
  playerTag: {
    color: '#bdaaff',
    backgroundColor: '#29233d',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    fontSize: 11,
  },
  profileButton: {
    backgroundColor: '#7651d9',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },
  profileButtonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 13,
  },
  emptyText: {
    color: '#9999ac',
    textAlign: 'center',
    marginHorizontal: 20,
    marginTop: 25,
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#151522',
    paddingVertical: 11,
    borderTopWidth: 1,
    borderTopColor: '#29283c',
  },
  navItem: {
    alignItems: 'center',
    gap: 3,
  },
  navIcon: {
    color: '#77798b',
    fontSize: 19,
  },
  navText: {
    color: '#77798b',
    fontSize: 10,
  },
  navActive: {
    color: '#a98aff',
    fontWeight: 'bold',
  },
  bottomSpace: {
    height: 20,
  },
});
