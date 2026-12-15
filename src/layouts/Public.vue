<template>
  <v-app>
    <v-main>
      <v-container class="fill-height d-flex align-center flex-wrap" fluid>
        <v-row>
          <v-col>
            <div class="mb-5 text-center">
              <v-icon
                icon="mdi-mosque-outline"
                size="100"
                color="light-blue-lighten-1"
              ></v-icon>
              <h1>
                Our Masjid
              </h1>
            </div>
            <router-view />
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>
