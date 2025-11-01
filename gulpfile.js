const { src, dest, series, parallel, watch } = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const concat = require('gulp-concat');
const postcss = require('gulp-postcss');
const autoprefixer = require('autoprefixer');
const browserSync = require('browser-sync').create();
const clean = require('gulp-clean');

const paths = {
  scss: 'src/scss/style.scss',
  scssAll: 'src/scss/**/*.scss',
  cssOut: 'dist/css',
  images: 'src/images/**/*.{png,jpg,jpeg}',
  imagesOut: 'dist/images',
  js: ['src/js/file1.js', 'src/js/file2.js'],
  jsOut: 'dist',
  html: 'src/index.html',
  cssSrcFolder: 'src/css/*.css',
  assets: 'src/assets/**/*',
  assetsOut: 'dist/assets',
  distJsGlob: 'dist/**/*.js'
};

// A2: SCSS -> CSS
function sassTask() {
  return src(paths.scss)
    .pipe(sass().on('error', sass.logError))
    .pipe(dest(paths.cssOut))
    .pipe(browserSync.stream());
}

// A4: Autoprefixer
function autoprefixTask() {
  return src(`${paths.cssOut}/*.css`)
    .pipe(postcss([autoprefixer()]))
    .pipe(dest(paths.cssOut))
    .pipe(browserSync.stream());
}

// A3: merge JS -> dist/all.js
function concatJsTask() {
  return src(paths.js, { allowEmpty: true })
    .pipe(concat('all.js'))
    .pipe(dest(paths.jsOut))
    .pipe(browserSync.stream());
}

// A5: Optimize images (ESM fix via dynamic import)
async function imagesTask() {
  const { default: imagemin } = await import('gulp-imagemin');
  return src(paths.images, { allowEmpty: true })
    .pipe(imagemin())
    .pipe(dest(paths.imagesOut));
}

// A6: watch SCSS
function watchScssTask() {
  watch(paths.scssAll, series(sassTask, autoprefixTask));
}

// A8: serve
function serveTask() {
  browserSync.init({
    server: { baseDir: 'src' },
    port: 3001
  });

  watch(paths.html).on('change', browserSync.reload);
  watch('src/js/*.js', series(concatJsTask));
  watch(paths.cssSrcFolder).on('change', browserSync.reload);
  watch(paths.scssAll, series(sassTask, autoprefixTask));
}

// A8: copy assets
function copyAssetsTask() {
  return src(paths.assets, { allowEmpty: true })
    .pipe(dest(paths.assetsOut));
}

// A8: clean js
function cleanJsTask() {
  return src(paths.distJsGlob, { read: false, allowEmpty: true })
    .pipe(clean());
}

// A7: build parallel
const build = parallel(sassTask, autoprefixTask, imagesTask);

// A8: default Task
const defaultTask = series(
  cleanJsTask,
  parallel(sassTask, autoprefixTask, imagesTask, copyAssetsTask)
);

exports.sass = sassTask;
exports.autoprefix = autoprefixTask;
exports.images = imagesTask;
exports.concat = concatJsTask;
exports.watch = series(build, watchScssTask);
exports.serve = series(build, concatJsTask, serveTask);
exports['copy-assets'] = copyAssetsTask;
exports.clean = cleanJsTask;
exports.build = build;
exports.default = defaultTask;
