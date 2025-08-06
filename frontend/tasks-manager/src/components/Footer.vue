<template>
    <p>&copy; {{ currentYear }} Task Manager. Все права защищены.</p>
</template>

<script setup>
const currentYear = new Date().getFullYear()
</script>

<style scoped>
p {
  text-align: center;
}
</style>
