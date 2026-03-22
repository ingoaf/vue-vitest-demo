<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getCountryAndFlag, getNationalityForName } from './HelloWorld'
const props = defineProps<{
  msg: string
  name: string
}>()
const emit = defineEmits(['hide'])
const isHidden = ref<boolean>(true)

const onClick = () => {
  isHidden.value = !isHidden.value
  emit('hide', isHidden.value)
}

const countryCode = ref<string>('')
const flag = ref<string>('')
const nationality = ref<string>('')

const loadNationality = async () => {
  countryCode.value = await getNationalityForName(props.name)
  const { country: c, flag: f } = await getCountryAndFlag(countryCode.value)
  flag.value = f
  nationality.value = c
}

onMounted(loadNationality)
</script>

<template>
  <div class="greetings">
    <h1 class="green">{{ msg }}</h1>
    <h3>
      You’ve successfully created a project with
      <a href="https://vite.dev/" target="_blank" rel="noopener">Vite</a> +
      <a href="https://vuejs.org/" target="_blank" rel="noopener">Vue 3</a>.
    </h3>
    <button @click="onClick">Click me</button>
    <div v-if="!isHidden" class="hidden-message">Hidden message</div>
    <div id="nationality">Your nationality probably is: {{ nationality }} {{ flag }}</div>
  </div>
</template>

<style scoped>
h1 {
  font-weight: 500;
  font-size: 2.6rem;
  position: relative;
  top: -10px;
}

h3 {
  font-size: 1.2rem;
}

.greetings h1,
.greetings h3 {
  text-align: center;
}

@media (min-width: 1024px) {
  .greetings h1,
  .greetings h3 {
    text-align: left;
  }
}
</style>
