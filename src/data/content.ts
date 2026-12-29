import { AudioLines, ChartNoAxesCombined, Clapperboard, Handshake, Lightbulb, Camera, Sparkles, Smile, Dumbbell, Gamepad2, Heart } from 'lucide-react'

// Atualize estes campos com os canais oficiais antes de publicar.
export const contact = { email: '', whatsapp: '558892544652', instagram: '' }

export const metrics = [
  { label: 'Campanhas realizadas', value: null as number | null },
  { label: 'Influenciadores conectados', value: null as number | null },
  { label: 'Alcance acumulado', value: null as number | null },
  { label: 'Marcas parceiras', value: null as number | null },
]

export const niches = [
  { title: 'Lifestyle', text: 'Conteúdos sobre rotina, cultura e experiências.', icon: Camera },
  { title: 'Entretenimento', text: 'Histórias e formatos que envolvem comunidades.', icon: Sparkles },
  { title: 'Humor', text: 'Comunicação leve e criativa com identificação.', icon: Smile },
  { title: 'Fitness', text: 'Movimento, esporte e hábitos de vida ativa.', icon: Dumbbell },
  { title: 'Games', text: 'Jogos e cultura digital em diferentes formatos.', icon: Gamepad2 },
  { title: 'Beleza', text: 'Autocuidado, beleza e tendências de consumo.', icon: Heart },
]

export const services = [
  { title: 'Marketing de influência', text: 'Planejamento e execução de campanhas com influenciadores digitais.', icon: AudioLines },
  { title: 'Gestão de influenciadores', text: 'Relacionamento, gerenciamento e desenvolvimento de parcerias com creators.', icon: Handshake },
  { title: 'Campanhas publicitárias', text: 'Criação de ações estratégicas para promover marcas, produtos e serviços.', icon: Clapperboard },
  { title: 'Estratégia digital', text: 'Planejamento de comunicação e posicionamento no ambiente digital.', icon: Lightbulb },
  { title: 'Análise de resultados', text: 'Monitoramento de desempenho, alcance, engajamento e indicadores de campanhas.', icon: ChartNoAxesCombined },
]

export const steps = [
  ['Entendimento', 'Conhecemos a marca, seus objetivos e seu público.'],
  ['Planejamento', 'Definimos a estratégia e identificamos os influenciadores adequados.'],
  ['Conexão', 'Estruturamos as parcerias e coordenamos as campanhas.'],
  ['Resultados', 'Acompanhamos os indicadores e avaliamos o desempenho das ações.'],
]
