<template>
  <div>
    <!-- UPCOMING -->
    <v-card class="mb-4 sidebar-card">
      <v-card-title>UPCOMING</v-card-title>
      <hr class="line">
      <v-list>
        <v-list-item
          v-for="(upcoming, index) in upcoming.slice(0, 5)"
          :key="`upcoming` + index"
          :href="'/detail-movie/' + upcoming.id"
        >
          <v-list-item-content>
            <v-list-item-title>
              <a>
                <span class="link">{{ upcoming.original_title }}</span>
              </a>
            </v-list-item-title>
          </v-list-item-content>
        </v-list-item>
        <v-list-item :href="'/upcoming'">
          <v-list-item-content>
            <v-list-item-title> More.. </v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-card>

    <!-- TOP RATED -->
    <v-card class="mb-4 sidebar-card">
      <v-card-title>TOP RATED</v-card-title>
      <hr>
      <v-list>
        <v-list-item
          v-for="(toprated, index) in top_rated.slice(0, 5)"
          :key="`toprated` + index"
          :href="'/detail-movie/' + toprated.id"
        >
          <v-list-item-content>
            <v-list-item-title>
              <a>
                <span class="link">{{ toprated.original_title }}</span>
              </a>
            </v-list-item-title>
          </v-list-item-content>
        </v-list-item>
        <v-list-item :href="'/toprated'">
          <v-list-item-content>
            <v-list-item-title> More.. </v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-card>

    <!-- POPULAR -->
    <v-card class="mb-4 sidebar-card">
      <v-card-title>POPULAR</v-card-title>
      <hr>
      <v-list>
        <v-list-item
          v-for="(popular, index) in popular.slice(0, 5)"
          :key="`popular` + index"
          :href="'/detail-movie/' + popular.id"
        >
          <v-list-item-content>
            <v-list-item-title>
              <a>
                <span class="link">{{ popular.original_title }}</span>
              </a>
            </v-list-item-title>
          </v-list-item-content>
        </v-list-item>
        <v-list-item :href="'/popular'">
          <v-list-item-content>
            <v-list-item-title> More.. </v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-card>
  </div>
</template>
<script>
export default {
  data() {
    return {
      apiDomain: "https://api.themoviedb.org/3",
      api_key: "edae0c763f1316a12eab1840e4f327d0",
      language_api: "&language=en-US",
      imageDomain: "https://image.tmdb.org/t/p/w500",
    };
  },
  props: ["upcoming", "top_rated", "popular"],
};
</script>

<style scoped>
hr {
    width: 90%;
    margin: auto;
}
a {
  text-decoration: none;
}
a:hover {
  opacity: 70%;
}
.link {
  color: black;
}
.sidebar-card {
    max-width: 380px;
}
</style>