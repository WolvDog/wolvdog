import { Linking, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HeroButton } from '@/components/HeroButton';
import { Logan } from '@/components/Logan';
import { COLORS, FONTS } from '@/constants/theme';
import { COMPANY } from '@/data/legal';

const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.wolvdog.app';
const WAITLIST_URL = 'https://www.wolvdog.com/#lista';

const LEGAL_LINKS = [
  { label: 'Privacidade', href: '/privacidade' },
  { label: 'Termos de uso', href: '/termos-de-uso' },
  { label: 'Excluir conta', href: '/excluir-conta' },
];

/** Caminhos que continuam abertos na web: as lojas exigem links públicos. */
export const PUBLIC_WEB_PATHS = LEGAL_LINKS.map((l) => l.href);

/** O app web foi encerrado em 28/12/2026: quem abre o endereço vai para as lojas. */
export function WebClosedPage() {
  return (
    <SafeAreaView edges={['top', 'bottom']} className="flex-1 bg-cloud">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24, maxWidth: 460, width: '100%', alignSelf: 'center' }}
      >
        <View className="items-center">
          <Logan size={150} mood="happy" />
          <Text
            className="mt-5 text-center"
            style={{ fontFamily: FONTS.display, fontSize: 30, lineHeight: 36, color: COLORS.ink }}
            accessibilityRole="header"
          >
            O WolvDog agora é no celular
          </Text>
          <Text className="mt-3 text-center text-base leading-6 text-ink-900">
            A versão pelo navegador foi encerrada. Baixe o app para continuar o treino com o Logan.
          </Text>
        </View>

        <HeroButton label="Baixar no Google Play" variant="hero" className="mt-7" onPress={() => void Linking.openURL(PLAY_URL)} />
        <HeroButton label="iPhone: avise-me" className="mt-3" onPress={() => void Linking.openURL(WAITLIST_URL)} />
        <Text className="mt-2 text-center text-sm text-ink-400">No iPhone, o WolvDog chega em breve.</Text>

        <View className="mt-6 rounded-xl border-2 border-ink-900 bg-white p-4">
          <Text className="text-base font-bold text-ink-900">Já tem conta?</Text>
          <Text className="mt-1 text-base leading-6 text-ink-900">
            No app, toque em &quot;Já tenho conta&quot; e entre com o mesmo e-mail. Seu progresso salvo na conta volta com você.
          </Text>
        </View>

        <View className="mt-7 flex-row flex-wrap justify-center">
          {LEGAL_LINKS.map((l) => (
            <Text
              key={l.href}
              accessibilityRole="link"
              onPress={() => void Linking.openURL(l.href)}
              className="mx-2 py-2 text-sm text-ink-900 underline"
            >
              {l.label}
            </Text>
          ))}
        </View>
        <Text className="mt-2 text-center text-xs text-ink-400">{COMPANY.email}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
