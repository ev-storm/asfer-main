<script setup>
const props = defineProps({
  modelValue: { type: Boolean, default: false },
});
</script>

<template>
  <div
    class="switch"
    :class="{ 'switch--on': modelValue }"
    @click="$emit('update:modelValue', !modelValue)"
  >
    <div class="switch__toggle"></div>
  </div>
</template>

<style lang="scss" scoped>
.switch {
  width: 40px;
  height: 20px;
  background-color: #cccccc00;
  border-radius: 25px;
  position: relative;
  cursor: pointer;
  transition: background-color 0.3s ease;
  border-width: 1px;
  bprder-style: solid;
  border-color: #fff;
  border-style: solid;

  &__toggle {
    width: 19px;
    height: 19px;
    background-color: #fff;
    border-radius: 50%;
    position: absolute;
    top: 0px;
    left: 0px;
    transition: transform 0.3s ease;
  }

  &--on {
    background-color: #4caf50;
    border-color: #ffffff00;

    & .switch__toggle {
      transform: translateX(19px);
    }
  }
}
</style>
