<template>
  <div class="p-4 lg:p-8 max-w-3xl mx-auto">
    <!-- Hero -->
    <div class="relative overflow-hidden bg-brand-gradient rounded-card shadow-card p-6 lg:p-8 mb-6 text-white">
      <div class="relative">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span class="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide">{{ isAuto ? 'Verifikasi Otomatis (eKYC)' : 'Verifikasi Manual' }}</span>
          <NuxtLink v-if="step === 1" to="/kyc" class="text-xs font-semibold text-white/80 hover:text-white underline underline-offset-2">Ganti metode</NuxtLink>
        </div>
        <h1 class="text-2xl lg:text-3xl font-display font-extrabold tracking-tight">{{ step <= steps.length ? steps[step - 1] : (autoApproved ? 'Verifikasi Berhasil' : 'Pengajuan Terkirim') }}</h1>
      </div>
    </div>

    <!-- Stepper -->
    <div class="mb-6">
      <div class="flex justify-between text-[11px]">
        <span v-for="(s, i) in steps" :key="i" class="flex-1 text-center" :class="step >= i + 1 ? 'text-primary-700 font-bold' : 'text-slate-400'">
          <span class="block w-7 h-7 mx-auto mb-1 rounded-full grid place-items-center" :class="step >= i + 1 ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-400'">{{ i + 1 }}</span>
          {{ s }}
        </span>
      </div>
      <div class="w-full bg-slate-100 rounded-full h-1.5 mt-3"><div class="bg-brand-gradient h-1.5 rounded-full transition-all" :style="{ width: (Math.min(step, steps.length) / steps.length) * 100 + '%' }"></div></div>
    </div>

    <div class="bg-white rounded-card border border-slate-100 shadow-card p-6 lg:p-8">
      <p v-if="error" class="mb-4 p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl">{{ error }}</p>
      <p v-if="restoredNote && step === 1" class="mb-4 p-3 bg-primary-50 border border-primary-100 text-primary-700 text-sm rounded-xl">Foto dan hasil pemeriksaan sebelumnya dipulihkan. Silakan lanjut, atau ganti foto bila perlu.</p>

      <!-- STEP 1: foto e-KTP + swafoto. Otomatis: dibaca & dinilai AI (sekuritas-ai). Manual: dicek tim Operasional. -->
      <div v-show="step === 1" class="space-y-6">
        <!-- Kamera (dipakai KTP & swafoto) -->
        <div v-if="cameraFor" class="rounded-xl overflow-hidden bg-black">
          <div class="relative">
            <video ref="videoEl" autoplay playsinline class="w-full max-h-80 bg-black object-cover" :style="cameraFor === 'selfie' ? 'transform: scaleX(-1)' : ''"></video>
            <div v-if="cameraFor === 'ktp'" class="absolute inset-0 flex items-center justify-center pointer-events-none p-6">
              <div class="w-full max-w-sm aspect-[1.586/1] border-2 border-dashed border-white/90 rounded-2xl shadow-[0_0_0_9999px_rgba(0,0,0,0.35)]"></div>
            </div>
            <div v-else class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none p-4 gap-3">
              <div class="w-40 h-52 border-2 border-dashed border-white/90 rounded-[50%] shadow-[0_0_0_9999px_rgba(0,0,0,0.35)]"></div>
              <div class="w-48 h-14 border-2 border-dashed border-white/70 rounded-lg"></div>
            </div>
            <p class="absolute bottom-2 inset-x-0 text-center text-white text-xs font-medium drop-shadow pointer-events-none px-4">
              {{ cameraFor === 'ktp' ? 'Posisikan seluruh e-KTP di dalam kotak' : 'Wajah di oval, e-KTP di kotak bawah' }}
            </p>
          </div>
          <div class="flex gap-2 p-3 bg-slate-900">
            <button class="flex-1 py-2.5 bg-brand-gradient text-white text-sm font-semibold rounded-lg" @click="capture(cameraFor!)"><UiIkon nama="kamera" class="inline-block w-4 h-4 mr-1 align-[-3px]" />Ambil Foto</button>
            <button class="px-4 py-2.5 bg-white/10 text-white text-sm rounded-lg" @click="closeCamera">Batal</button>
          </div>
        </div>

        <!-- 1. Foto e-KTP -->
        <section v-show="!cameraFor">
          <div class="flex items-center gap-2 mb-1">
            <span class="w-6 h-6 rounded-full bg-primary-600 text-white text-xs font-bold grid place-items-center">1</span>
            <h2 class="text-lg font-display font-extrabold text-slate-800">Foto e-KTP</h2>
          </div>
          <p class="text-sm text-slate-500 mb-4">
            Pilih unggah foto atau ambil langsung dengan kamera.
            {{ isAuto ? 'AI membaca NIK, nama, tanggal lahir, dan data lain secara otomatis.' : 'Pastikan seluruh e-KTP terlihat, tulisan terbaca, tidak buram, dan tidak terpotong.' }}
          </p>
          <div v-if="ktpPreview" class="border-2 border-primary-200 bg-primary-50/50 rounded-xl p-3 text-center">
            <img :src="ktpPreview" class="max-h-48 mx-auto rounded-lg" alt="e-KTP" />
            <div class="flex justify-center gap-4 mt-2 text-xs font-semibold">
              <button class="text-primary-600" @click="ktpInput?.click()"><UiIkon nama="folder" class="inline-block w-4 h-4 mr-1 align-[-3px]" />Ganti foto</button>
              <button class="text-primary-600" @click="openCamera('ktp', 'environment')"><UiIkon nama="kamera" class="inline-block w-4 h-4 mr-1 align-[-3px]" />Foto ulang</button>
            </div>
          </div>
          <div v-else class="grid grid-cols-2 gap-3">
            <button class="flex flex-col items-center gap-2 py-6 border-2 border-dashed border-slate-300 rounded-xl hover:border-primary-400" @click="ktpInput?.click()"><UiIkon nama="folder" class="w-7 h-7 text-primary-600" /><span class="text-sm font-semibold text-slate-700">Unggah foto</span><span class="text-[11px] text-slate-400">JPG/PNG dari galeri</span></button>
            <button class="flex flex-col items-center gap-2 py-6 border-2 border-dashed border-slate-300 rounded-xl hover:border-primary-400" @click="openCamera('ktp', 'environment')"><UiIkon nama="kamera" class="w-7 h-7 text-primary-600" /><span class="text-sm font-semibold text-slate-700">Foto dengan Kamera</span><span class="text-[11px] text-slate-400">Kamera belakang</span></button>
          </div>
          <input ref="ktpInput" type="file" accept="image/*" class="hidden" @change="onPick($event, 'ktp')" />

          <StatusAi v-if="ocrScanning" :ai="aiKtp" :detik="ktpElapsed" kerja="AI membaca e-KTP," @manual="keManual" />

          <div v-if="bukanKtp" role="alert" class="mt-4 rounded-xl bg-red-50 p-4 text-red-800">
            <p class="font-semibold">Foto ini tidak terbaca sebagai e-KTP</p>
            <p class="mt-1 text-sm">NIK 16 digit tidak ditemukan. Foto ulang e-KTP asli dari dekat: seluruh kartu masuk bingkai, tulisan tajam, tanpa pantulan cahaya.</p>
            <div class="mt-2 flex flex-wrap gap-x-5">
              <button type="button" class="min-h-[44px] text-sm font-semibold underline underline-offset-4" @click="ktpInput?.click()">Ganti foto</button>
              <button type="button" class="min-h-[44px] text-sm font-semibold underline underline-offset-4" @click="keManual">Pindah ke verifikasi manual</button>
            </div>
          </div>
          <p v-else-if="ocrResult && (ocrResult.is_blur || ocrResult.is_low_light)" role="alert" class="mt-4 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
            Foto e-KTP {{ ocrResult.is_low_light ? 'terlalu gelap' : 'buram' }}, jadi pengajuan tidak bisa disetujui otomatis. Ganti foto supaya hasilnya langsung keluar.
          </p>

          <!-- Hasil baca AI -->
          <div v-if="ocrResult && !bukanKtp" class="mt-4 rounded-xl border border-slate-200 overflow-hidden">
            <div class="flex items-center justify-between gap-3 px-4 py-3 bg-slate-50 border-b border-slate-200">
              <p class="text-sm font-semibold text-slate-800">Hasil baca AI</p>
              <ScoreBadge :score="ocrResult.ocr_confidence" :min="thr.ocr" label="Keterbacaan" />
            </div>
            <dl class="grid grid-cols-[auto,1fr] gap-x-4 gap-y-1.5 px-4 py-3 text-sm">
              <template v-for="row in ocrRows" :key="row[0]"><dt class="text-slate-400">{{ row[0] }}</dt><dd class="font-semibold text-slate-800">{{ row[1] || '—' }}</dd></template>
            </dl>
            <div class="px-4 pb-4 flex flex-wrap gap-2">
              <Check :ok="!ocrResult.is_blur" :text="ocrResult.is_blur ? 'Foto buram' : 'Foto tajam (tidak buram)'" />
              <Check :ok="!ocrResult.is_low_light" :text="ocrResult.is_low_light ? 'Pencahayaan kurang' : 'Pencahayaan cukup'" />
              <Check :ok="!ocrResult.is_screenshot" :text="ocrResult.is_screenshot ? 'Terindikasi tangkapan layar' : 'Bukan tangkapan layar'" />
              <Check v-if="dukcapil" :ok="!!dukcapil.verified" :text="dukcapil.source === 'dukcapil' ? (dukcapil.verified ? 'NIK cocok di Dukcapil' : 'NIK tidak cocok di Dukcapil') : (dukcapil.verified ? 'Susunan NIK benar' : 'Susunan NIK tidak cocok')" />
            </div>
          </div>
          <p v-if="ktpError" class="mt-3 p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl">{{ ktpError }}
            <span class="flex flex-wrap gap-x-5"><button v-if="ktpFile" type="button" class="min-h-[44px] font-semibold underline underline-offset-4" @click="runKtpOcr(ktpFile)">Coba lagi</button><button type="button" class="min-h-[44px] font-semibold underline underline-offset-4" @click="keManual">Pindah ke verifikasi manual</button></span>
          </p>
        </section>

        <!-- 2. Swafoto dengan e-KTP -->
        <section v-show="!cameraFor" class="pt-5 border-t border-slate-100">
          <div class="flex items-center gap-2 mb-1">
            <span class="w-6 h-6 rounded-full bg-primary-600 text-white text-xs font-bold grid place-items-center">2</span>
            <h2 class="text-lg font-display font-extrabold text-slate-800">Swafoto dengan e-KTP</h2>
          </div>
          <p class="text-sm text-slate-500 mb-4">
            Foto wajah sambil memegang e-KTP di bawah dagu.
            {{ isAuto ? 'AI mengecek keaslian wajah (liveness) dan mencocokkannya dengan foto di e-KTP.' : 'Wajah dan e-KTP harus terlihat jelas dalam satu foto, tanpa kacamata gelap atau masker.' }}
          </p>
          <div v-if="selfiePreview" class="border-2 border-primary-200 bg-primary-50/50 rounded-xl p-3 text-center">
            <img :src="selfiePreview" class="max-h-48 mx-auto rounded-lg" alt="Swafoto dengan e-KTP" />
            <div class="flex justify-center gap-4 mt-2 text-xs font-semibold">
              <button class="text-primary-600" @click="selfieInput?.click()"><UiIkon nama="folder" class="inline-block w-4 h-4 mr-1 align-[-3px]" />Ganti foto</button>
              <button class="text-primary-600" @click="openCamera('selfie', 'user')"><UiIkon nama="kamera" class="inline-block w-4 h-4 mr-1 align-[-3px]" />Foto ulang</button>
            </div>
          </div>
          <div v-else class="grid grid-cols-2 gap-3">
            <button class="flex flex-col items-center gap-2 py-6 border-2 border-dashed border-slate-300 rounded-xl hover:border-primary-400" @click="selfieInput?.click()"><UiIkon nama="folder" class="w-7 h-7 text-primary-600" /><span class="text-sm font-semibold text-slate-700">Unggah foto</span><span class="text-[11px] text-slate-400">JPG/PNG dari galeri</span></button>
            <button class="flex flex-col items-center gap-2 py-6 border-2 border-dashed border-slate-300 rounded-xl hover:border-primary-400" @click="openCamera('selfie', 'user')"><UiIkon nama="kamera" class="w-7 h-7 text-primary-600" /><span class="text-sm font-semibold text-slate-700">Foto dengan Kamera</span><span class="text-[11px] text-slate-400">Kamera depan</span></button>
          </div>
          <input ref="selfieInput" type="file" accept="image/*" class="hidden" @change="onPick($event, 'selfie')" />

          <p v-if="selfieFile && selfieWaiting" class="mt-3 text-sm text-slate-500">Swafoto siap. Pemeriksaan wajah dimulai setelah AI selesai membaca e-KTP.</p>
          <StatusAi v-if="selfieScanning" :ai="aiWajah" :detik="selfieElapsed" :kerja="selfieStage" @manual="keManual" />

          <div v-if="livenessResult" class="mt-4 rounded-xl border border-slate-200 overflow-hidden">
            <div class="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center gap-2 justify-between">
              <p class="text-sm font-semibold text-slate-800">Hasil pemeriksaan wajah</p>
              <div class="flex flex-wrap gap-2">
                <ScoreBadge :score="livenessResult.liveness_score" :min="thr.liveness" label="Keaslian wajah" />
                <ScoreBadge v-if="faceResult" :score="faceResult.face_match_score" :min="thr.face_match" label="Cocok dgn KTP" />
              </div>
            </div>
            <div class="p-4 flex flex-wrap gap-2">
              <Check :ok="!!livenessResult.liveness_passed" :text="livenessResult.liveness_passed ? 'Wajah asli (liveness lolos)' : 'Liveness tidak lolos'" />
              <Check :ok="!livenessResult.is_printed_photo" :text="livenessResult.is_printed_photo ? 'Terindikasi foto cetak' : 'Bukan foto cetak'" />
              <Check :ok="!livenessResult.is_replay" :text="livenessResult.is_replay ? 'Terindikasi foto dari layar' : 'Bukan foto dari layar'" />
              <Check v-if="livenessResult.ktp_detected != null" :ok="!!livenessResult.ktp_detected" :text="livenessResult.ktp_detected ? 'e-KTP terlihat di swafoto' : 'e-KTP tidak terlihat di swafoto'" />
              <Check v-if="livenessResult.nik_match != null" :ok="!!livenessResult.nik_match" :text="livenessResult.nik_match ? 'NIK di e-KTP yang dipegang sama' : 'NIK di e-KTP yang dipegang berbeda'" />
              <Check v-if="faceResult" :ok="!!faceResult.face_matched" :text="faceResult.face_matched ? 'Wajah cocok dengan foto e-KTP' : 'Wajah tidak cocok dengan foto e-KTP'" />
            </div>
          </div>
          <p v-if="selfieError" class="mt-3 p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl">{{ selfieError }}
            <span class="flex flex-wrap gap-x-5"><button v-if="selfieFile && ocrResult" type="button" class="min-h-[44px] font-semibold underline underline-offset-4" @click="runSelfie()">Coba lagi</button><button type="button" class="min-h-[44px] font-semibold underline underline-offset-4" @click="keManual">Pindah ke verifikasi manual</button></span>
          </p>
        </section>

        <!-- Ringkasan skor eKYC -->
        <section v-if="estimate" class="rounded-xl p-4 border" :class="estimate.cls">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p class="text-xs font-semibold uppercase tracking-wide opacity-70">Perkiraan skor eKYC</p>
              <p class="text-3xl font-bold">{{ estimate.score }}<span class="text-base font-semibold opacity-60">/100</span></p>
            </div>
            <div class="text-right">
              <p class="font-bold">{{ estimate.label }}</p>
              <p class="text-xs opacity-80">{{ estimate.hint }}</p>
            </div>
          </div>
          <p class="text-[11px] opacity-70 mt-2">Bobot: keterbacaan KTP 20% · keaslian wajah 35% · kecocokan wajah 45%. Keputusan akhir dihitung saat pengajuan dikirim.</p>
        </section>
        <p v-if="isAuto && aiFailed" class="text-xs text-slate-500">
          AI belum berhasil memeriksa foto. Anda bisa coba lagi, atau tetap lanjut — pengajuan akan diperiksa manual oleh tim Operasional.
        </p>

        <!-- 3. Data verifikasi (langkah #1 CGS): kewarganegaraan, kategori produk, sales, identitas, rekening tabungan -->
        <section v-show="!cameraFor" class="pt-5 border-t border-slate-100 space-y-4">
          <div class="flex items-center gap-2">
            <span class="w-6 h-6 rounded-full bg-primary-600 text-white text-xs font-bold grid place-items-center">3</span>
            <h2 class="text-lg font-display font-extrabold text-slate-800">Data Verifikasi</h2>
          </div>
          <div class="grid sm:grid-cols-2 gap-3">
            <F label="Kewarganegaraan"><select v-model="acc.citizenship" class="fld"><option value="WNI">Indonesia (WNI)</option><option value="WNA">Asing (WNA)</option></select></F>
            <F label="Kategori Produk Investasi"><select v-model="acc.product" class="fld"><option value="saham_reguler">Saham - Reguler</option><option value="saham_syariah">Saham - Syariah</option><option value="obligasi">Obligasi</option></select></F>
          </div>
          <F label="Sales Representative (opsional)">
            <select v-model="acc.sales" class="fld"><option value="">Tidak ada / langsung online</option><option v-for="s in salesReps" :key="s" :value="s">{{ s }}</option></select>
          </F>
          <F label="Nama Lengkap (sesuai e-KTP)"><input v-model="acc.full_name" class="fld" autocomplete="name" /></F>
          <div class="grid sm:grid-cols-2 gap-3">
            <F label="No. e-KTP (NIK, 16 digit)"><input v-model="f.nik" maxlength="16" inputmode="numeric" class="fld" /></F>
            <F label="Nama Ibu Kandung"><input v-model="f.mother_maiden_name" class="fld" /></F>
          </div>
          <div class="grid sm:grid-cols-3 gap-3">
            <F label="Jenis Kelamin"><select v-model="f.gender" class="fld"><option value="">Pilih</option><option value="M">Laki-laki</option><option value="F">Perempuan</option></select></F>
            <F label="Tempat Lahir"><input v-model="acc.birth_place" class="fld" /></F>
            <F label="Tanggal Lahir"><input v-model="f.birth_date" type="date" class="fld" /></F>
          </div>
          <div class="rounded-xl border border-slate-200 p-4 space-y-3">
            <p class="text-sm font-semibold text-primary-700">Rekening Tabungan (untuk penarikan dana)</p>
            <div class="grid sm:grid-cols-2 gap-3">
              <F label="Bank"><select v-model="acc.bank" class="fld"><option value="">Pilih bank</option><option v-for="b in banks" :key="b" :value="b">{{ b }}</option></select></F>
              <F v-if="acc.bank === 'Bank lainnya'" label="Nama bank"><input v-model="acc.bank_other" class="fld" /></F>
              <F label="Nomor Rekening"><input v-model="acc.bank_number" inputmode="numeric" class="fld" /></F>
              <F label="Nama Pemilik Rekening"><input v-model="acc.bank_holder" class="fld" /></F>
            </div>
            <p class="text-xs text-slate-500">Rekening Dana Nasabah (RDN) Anda: <b class="text-primary-700">{{ rdn }}</b>. RDN dipilih otomatis mengikuti bank tabungan dan kategori produk.</p>
          </div>
        </section>
      </div>

      <!-- STEP 2: Data Pribadi -->
      <div v-show="step === 2" class="space-y-4">
        <h2 class="text-lg font-display font-extrabold text-slate-800">Data Pribadi</h2>
        <p class="text-xs text-slate-400 -mt-2">{{ localOcr ? 'Sebagian terisi otomatis dari e-KTP — periksa & lengkapi.' : 'Isi sesuai data di e-KTP Anda.' }}</p>
        <F label="Jenis Layanan Transaksi">
          <div class="grid sm:grid-cols-2 gap-2">
            <label v-for="o in services" :key="o.v" class="flex gap-3 rounded-xl border p-3 cursor-pointer text-sm" :class="pri.service === o.v ? 'border-primary-500 bg-primary-50' : 'border-slate-200'">
              <input v-model="pri.service" type="radio" :value="o.v" class="mt-0.5" />
              <span><b class="text-slate-800">{{ o.t }}</b><br><span class="text-xs text-slate-500">{{ o.d }}</span></span>
            </label>
          </div>
        </F>
        <div class="grid grid-cols-2 gap-3">
          <F label="Agama"><select v-model="pri.religion" class="fld"><option value="">Pilih</option><option v-for="r in religions" :key="r">{{ r }}</option></select></F>
          <F label="NPWP">
            <select v-model="pri.npwp_has" class="fld"><option value="ada">Ada</option><option value="tidak">Tidak ada / tidak bersedia</option></select>
          </F>
        </div>
        <F v-if="pri.npwp_has === 'ada'" label="Nomor NPWP (16 digit)"><input v-model="pri.npwp" maxlength="16" inputmode="numeric" class="fld" /></F>
        <div class="grid grid-cols-2 gap-3">
          <F label="Status Perkawinan"><select v-model="f.marital_status" class="fld"><option value="">Pilih</option><option value="single">Belum Menikah</option><option value="married">Menikah</option><option value="divorced">Cerai</option><option value="widowed">Janda/Duda</option></select></F>
          <F label="Pendidikan"><select v-model="f.education" class="fld"><option value="">Pilih</option><option value="sd">SD</option><option value="smp">SMP</option><option value="sma">SMA</option><option value="diploma">Diploma</option><option value="s1">S1</option><option value="s2">S2</option><option value="s3">S3</option><option value="other">Lainnya</option></select></F>
        </div>
        <F label="Alamat Sesuai e-KTP"><textarea v-model="f.address" rows="2" class="fld"></textarea></F>
        <div class="grid grid-cols-3 gap-3">
          <F label="Provinsi"><input v-model="f.province" class="fld" /></F>
          <F label="Kota"><input v-model="f.city" class="fld" /></F>
          <F label="Kode Pos"><input v-model="f.postal_code" maxlength="10" class="fld" /></F>
        </div>
        <label class="flex items-center gap-2 text-sm text-slate-600"><input v-model="pri.same_address" type="checkbox" class="rounded text-primary-600" /> Alamat terkini / korespondensi sama dengan alamat e-KTP</label>
        <template v-if="!pri.same_address">
          <F label="Alamat Terkini / Korespondensi"><textarea v-model="pri.curr_address" rows="2" class="fld"></textarea></F>
          <div class="grid grid-cols-3 gap-3">
            <F label="Provinsi"><input v-model="pri.curr_province" class="fld" /></F>
            <F label="Kota"><input v-model="pri.curr_city" class="fld" /></F>
            <F label="Kode Pos"><input v-model="pri.curr_postal" maxlength="10" class="fld" /></F>
          </div>
        </template>
        <div class="grid grid-cols-2 gap-3">
          <F label="Nomor Handphone"><input v-model="pri.phone" inputmode="tel" class="fld" placeholder="08…" /></F>
          <F label="Email"><input :value="authStore.user?.email" readonly class="fld bg-slate-50 text-slate-500" /></F>
        </div>
      </div>

      <!-- STEP 3: Data Pekerjaan -->
      <div v-show="step === 3" class="space-y-4">
        <h2 class="text-lg font-display font-extrabold text-slate-800">Data Pekerjaan</h2>
        <div class="grid grid-cols-2 gap-3">
          <F label="Pekerjaan"><select v-model="f.occupation" class="fld"><option value="">Pilih</option><option value="pns">PNS</option><option value="tni_polri">TNI/Polri</option><option value="karyawan_swasta">Karyawan Swasta</option><option value="wiraswasta">Wiraswasta</option><option value="profesional">Profesional</option><option value="ibu_rumah_tangga">Ibu Rumah Tangga</option><option value="pelajar">Pelajar/Mahasiswa</option><option value="pensiunan">Pensiunan</option><option value="other">Lainnya</option></select></F>
          <F label="Sumber Dana"><select v-model="f.source_of_fund" class="fld"><option value="">Pilih</option><option value="gaji">Gaji</option><option value="usaha">Usaha</option><option value="investasi">Hasil Investasi</option><option value="warisan">Warisan</option><option value="hadiah">Hadiah</option><option value="other">Lainnya</option></select></F>
        </div>
        <F label="Apakah Anda anggota grup/afiliasi PT Lotus Andalan Sekuritas?">
          <div class="flex gap-6 text-sm pt-1">
            <label class="flex items-center gap-2"><input type="radio" value="ya" v-model="emp.affiliated" /> Ya</label>
            <label class="flex items-center gap-2"><input type="radio" value="tidak" v-model="emp.affiliated" /> Tidak</label>
          </div>
        </F>
        <F label="Dalam hal ini bertindak sebagai">
          <div class="flex gap-6 text-sm pt-1">
            <label class="flex items-center gap-2"><input type="radio" value="diri_sendiri" v-model="emp.acting_as" /> Diri Sendiri</label>
            <label class="flex items-center gap-2"><input type="radio" value="pihak_lain" v-model="emp.acting_as" /> Pihak lain</label>
          </div>
        </F>
        <div class="grid grid-cols-2 gap-3">
          <F label="Nama Perusahaan"><input v-model="emp.company_name" class="fld" /></F>
          <F label="Jabatan"><input v-model="emp.position" class="fld" /></F>
          <F label="Bidang Usaha"><input v-model="emp.business_field" class="fld" /></F>
          <F label="Lama Bekerja">
            <div class="flex gap-2 items-center"><input v-model.number="emp.work_years" type="number" min="0" aria-label="Tahun" class="fld !px-2" /><span class="text-sm text-slate-500">th</span><input v-model.number="emp.work_months" type="number" min="0" max="11" aria-label="Bulan" class="fld !px-2" /><span class="text-sm text-slate-500">bln</span></div>
          </F>
        </div>
        <F label="Pendapatan Kotor Per Tahun"><select v-model="f.income_level" class="fld"><option value="">Pilih</option><option value="below_5jt">&lt; Rp 10 juta</option><option value="5jt_10jt">Rp 10–50 juta</option><option value="10jt_25jt">Rp 50–100 juta</option><option value="25jt_50jt">Rp 100–500 juta</option><option value="above_50jt">&gt; Rp 500 juta</option></select></F>
        <div class="pt-2 border-t border-slate-100">
          <p class="text-sm font-semibold text-primary-700 mb-3">Alamat Kantor</p>
          <div class="grid grid-cols-2 gap-3">
            <F label="Negara"><input v-model="emp.office.country" class="fld" /></F>
            <F label="Kode Pos"><input v-model="emp.office.postal_code" class="fld" /></F>
            <F label="Provinsi"><input v-model="emp.office.province" class="fld" /></F>
            <F label="Kota"><input v-model="emp.office.city" class="fld" /></F>
          </div>
          <F label="Alamat Kantor" class="mt-3"><textarea v-model="emp.office.address" rows="2" class="fld"></textarea></F>
          <div class="grid grid-cols-2 gap-3 mt-3">
            <F label="Telp. Kantor"><input v-model="emp.office.phone" class="fld" /></F>
            <F label="E-mail Kantor"><input v-model="emp.office.email" type="email" class="fld" /></F>
          </div>
        </div>
      </div>

      <!-- STEP 4: Informasi Tambahan -->
      <div v-show="step === 4" class="space-y-5">
        <h2 class="text-lg font-display font-extrabold text-slate-800">Informasi Investasi</h2>
        <div class="grid grid-cols-2 gap-3">
          <F label="Tujuan Investasi"><select v-model="add.investment_objective" class="fld"><option value="">Pilih</option><option value="keuntungan">Keuntungan</option><option value="jangka_panjang">Jangka Panjang</option><option value="penghasilan">Penghasilan</option><option value="spekulasi">Spekulasi</option><option value="lainnya">Lainnya</option></select></F>
          <F label="Pengalaman Investasi"><select v-model="add.investment_experience" class="fld"><option value="">Pilih</option><option value="saham">Saham</option><option value="reksadana">Reksa Dana</option><option value="obligasi">Obligasi</option><option value="belum">Belum ada</option><option value="lainnya">Lainnya</option></select></F>
        </div>
        <div class="pt-2 border-t border-slate-100">
          <div class="flex items-center justify-between mb-2"><p class="text-sm font-semibold text-primary-700">Informasi Tambahan</p><button type="button" class="text-xs font-semibold text-primary-600 underline" @click="add.questions = add.questions.map(() => false)">Pilih semua: Tidak</button></div>
          <div v-for="(q, i) in questions" :key="i" class="flex items-start justify-between gap-3 py-2 border-b border-slate-50 text-sm">
            <span class="text-slate-600 flex-1">{{ i + 1 }}. {{ q }}</span>
            <div class="flex gap-3 shrink-0"><label class="flex items-center gap-1"><input type="radio" :value="true" v-model="add.questions[i]" /> Ya</label><label class="flex items-center gap-1"><input type="radio" :value="false" v-model="add.questions[i]" /> Tidak</label></div>
          </div>
          <F label="Darimana Anda mengetahui Lotus?" class="mt-3"><select v-model="add.know_from" class="fld"><option value="">Pilih</option><option value="keluarga">Keluarga/Teman</option><option value="event">Event</option><option value="medsos">Media Sosial</option><option value="website">Website</option><option value="internet">Internet</option><option value="spm">Sekolah Pasar Modal</option><option value="lainnya">Lainnya</option></select></F>
        </div>
        <div class="pt-2 border-t border-slate-100">
          <div class="flex items-center justify-between mb-2"><p class="text-sm font-semibold text-primary-700">FATCA Deklarasi</p><button type="button" class="text-xs font-semibold text-primary-600 underline" @click="add.fatca = add.fatca.map(() => false); add.tax_other = false">Pilih semua: Tidak</button></div>
          <div v-for="(q, i) in fatca" :key="i" class="flex items-start justify-between gap-3 py-2 border-b border-slate-50 text-sm">
            <span class="text-slate-600 flex-1">{{ i + 1 }}. {{ q }}</span>
            <div class="flex gap-3 shrink-0"><label class="flex items-center gap-1"><input type="radio" :value="true" v-model="add.fatca[i]" /> Ya</label><label class="flex items-center gap-1"><input type="radio" :value="false" v-model="add.fatca[i]" /> Tidak</label></div>
          </div>
          <F label="Punya residensi/identitas pajak negara lain?" class="mt-3">
            <div class="flex gap-6 text-sm pt-1"><label class="flex items-center gap-2"><input type="radio" :value="true" v-model="add.tax_other" /> Ya</label><label class="flex items-center gap-2"><input type="radio" :value="false" v-model="add.tax_other" /> Tidak</label></div>
          </F>
        </div>
      </div>

      <!-- STEP 5: Persyaratan & Ketentuan -->
      <div v-show="step === 5" class="space-y-5">
        <h2 class="text-lg font-display font-extrabold text-slate-800">Persyaratan &amp; Ketentuan</h2>
        <div class="rounded-xl border border-slate-200 p-4 max-h-36 overflow-y-auto text-xs text-slate-500 leading-relaxed">
          <p class="font-semibold text-slate-700 mb-1">Persyaratan &amp; Ketentuan Rekening Dana Nasabah — {{ rdn }}</p>
          Rekening Dana Nasabah (RDN) dibuka atas nama Nasabah pada bank yang dipilih dan hanya digunakan untuk menampung dana transaksi efek melalui PT Lotus Andalan Sekuritas. Nasabah memberikan kuasa kepada Lotus untuk melakukan debet/kredit RDN sesuai transaksi efek, serta menyetujui ketentuan pembukaan rekening, biaya, dan penutupan rekening yang berlaku di bank tersebut.
        </div>
        <label class="flex items-start gap-3 text-sm text-slate-600">
          <input type="checkbox" v-model="agreeRdn" class="mt-0.5 rounded text-primary-600" />
          <span>Saya telah membaca dan menyetujui Persyaratan &amp; Ketentuan {{ rdn }}.</span>
        </label>
        <div class="rounded-xl border border-slate-200 p-4 max-h-36 overflow-y-auto text-xs text-slate-500 leading-relaxed">
          <p class="font-semibold text-slate-700 mb-1">Persyaratan &amp; Ketentuan PT Lotus Andalan Sekuritas</p>
          Persyaratan ini mengatur hubungan antara PT Lotus Andalan Sekuritas selaku Perusahaan Efek anggota Bursa Efek Indonesia dan Nasabah pemegang rekening efek. Transaksi efek dilakukan melalui platform LOTS (web, desktop, mobile) setelah rekening efek, Single Investor Identification (SID), dan Sub Rekening Efek di KSEI aktif serta dana telah tersedia di RDN. Nasabah memahami risiko investasi di pasar modal dan menyatakan seluruh data yang diberikan benar.
        </div>
        <label class="flex items-start gap-3 text-sm text-slate-600">
          <input type="checkbox" v-model="agreeTnc" class="mt-0.5 rounded text-primary-600" />
          <span>Saya telah membaca, memahami, dan menyetujui Persyaratan &amp; Ketentuan PT Lotus Andalan Sekuritas.</span>
        </label>

        <!-- Dokumen -->
        <div class="pt-2 border-t border-slate-100">
          <p class="text-sm font-semibold text-primary-700 mb-3">Foto Dokumen</p>
          <div class="grid grid-cols-2 gap-3">
            <Upload label="Foto NPWP" type="npwp" :done="uploads.npwp" @uploaded="uploads.npwp = true" @err="(m:string)=>error=m" />
            <Upload label="Buku Tabungan / Screenshot m-banking" type="bank_book" :done="uploads.bank_book" @uploaded="uploads.bank_book = true" @err="(m:string)=>error=m" />
          </div>
        </div>

        <!-- Tanda tangan & paraf -->
        <div class="pt-2 border-t border-slate-100">
          <p class="text-sm font-semibold text-primary-700 mb-3">Tanda Tangan &amp; Paraf</p>
          <div class="grid sm:grid-cols-2 gap-4">
            <div>
              <p class="text-xs text-slate-500 mb-1.5">Tanda Tangan</p>
              <canvas ref="sigCanvas" class="w-full h-28 border border-slate-300 rounded-xl bg-white touch-none"></canvas>
              <div class="flex gap-4 mt-1 text-xs"><button type="button" class="text-slate-500" @click="clearPad('sig')">Hapus</button><label class="text-primary-600 font-semibold cursor-pointer">Upload Signature<input type="file" accept="image/*" class="hidden" @change="loadPadImage($event, 'sig')" /></label></div>
            </div>
            <div>
              <p class="text-xs text-slate-500 mb-1.5">Paraf</p>
              <canvas ref="parafCanvas" class="w-full h-28 border border-slate-300 rounded-xl bg-white touch-none"></canvas>
              <div class="flex gap-4 mt-1 text-xs"><button type="button" class="text-slate-500" @click="clearPad('paraf')">Hapus</button><label class="text-primary-600 font-semibold cursor-pointer">Upload Paraf<input type="file" accept="image/*" class="hidden" @change="loadPadImage($event, 'paraf')" /></label></div>
            </div>
          </div>
        </div>
      </div>

      <!-- STEP 6: Hasil -->
      <div v-show="step === 6" class="text-center">
        <div class="w-16 h-16 mx-auto rounded-2xl grid place-items-center mb-4" :class="autoApproved ? 'bg-emerald-50' : 'bg-primary-50'">
          <svg v-if="autoApproved" class="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
          <svg v-else class="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
        </div>
        <h2 class="text-xl font-display font-extrabold text-slate-800 mb-1">{{ autoApproved ? 'Identitas Terverifikasi!' : 'Pengajuan Terkirim!' }}</h2>
        <p class="text-sm text-slate-500 mb-2 max-w-md mx-auto">{{ resultText }}</p>
        <div v-if="verifyResult" class="max-w-md mx-auto my-6 rounded-xl border border-slate-200 text-left overflow-hidden">
          <div class="px-4 py-3 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
            <span class="text-sm font-semibold text-slate-800">Skor eKYC</span>
            <span class="text-2xl font-bold text-primary-700">{{ verifyResult.final_score }}<span class="text-sm text-slate-400">/100</span></span>
          </div>
          <div class="p-4 space-y-2 text-sm">
            <div class="flex justify-between"><span class="text-slate-500">Keterbacaan e-KTP</span><ScoreBadge :score="verifyResult.ocr_score" :min="thr.ocr" /></div>
            <div class="flex justify-between"><span class="text-slate-500">Keaslian wajah</span><ScoreBadge :score="verifyResult.liveness_score" :min="thr.liveness" /></div>
            <div class="flex justify-between"><span class="text-slate-500">Kecocokan wajah</span><ScoreBadge :score="verifyResult.face_match_score" :min="thr.face_match" /></div>
            <p class="pt-2 border-t border-slate-100 text-slate-600">
              Hasil AI: <b>{{ decisionLabel(verifyResult.decision) }}</b>. Status:
              <b :class="autoApproved ? 'text-emerald-600' : 'text-amber-600'">{{ autoApproved ? 'disetujui — SID sedang diproses KSEI' : 'menunggu review tim Operasional' }}</b>.
            </p>
          </div>
        </div>
        <p v-else class="text-sm text-slate-500 mb-6">Status: <b class="text-amber-600">menunggu review tim Operasional</b>.</p>
        <div class="flex flex-wrap justify-center gap-3">
          <NuxtLink to="/kyc" class="inline-block px-6 py-3 border border-slate-200 text-slate-700 text-sm font-semibold rounded-xl">Lihat Status</NuxtLink>
          <NuxtLink to="/dashboard" class="inline-block px-6 py-3 bg-brand-gradient text-white text-sm font-semibold rounded-xl shadow-card">Ke Dashboard</NuxtLink>
        </div>
      </div>

      <!-- Tinjau data sebelum dikirim -->
      <div v-if="reviewing" class="fixed inset-0 z-50 bg-slate-900/50 flex items-end sm:items-center justify-center p-0 sm:p-6" @click.self="reviewing = false">
        <div class="bg-white w-full sm:max-w-2xl max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl p-6">
          <h2 class="text-xl font-display font-extrabold text-slate-900">Periksa Kembali Data Anda</h2>
          <p class="text-sm text-slate-500 mt-1">Pastikan data sudah benar sebelum pengajuan dikirim.</p>
          <dl v-for="sec in reviewRows" :key="sec.t" class="mt-5">
            <p class="text-xs font-bold uppercase tracking-wide text-primary-700 mb-2">{{ sec.t }}</p>
            <div class="grid grid-cols-[150px_1fr] gap-x-4 gap-y-1.5 text-sm">
              <template v-for="r in sec.rows" :key="r[0]"><dt class="text-slate-500">{{ r[0] }}</dt><dd class="font-medium text-slate-800">{{ r[1] || '—' }}</dd></template>
            </div>
          </dl>
          <div class="mt-6 flex gap-3 justify-end">
            <button type="button" class="px-4 py-2.5 text-sm text-slate-600" @click="reviewing = false">Ubah Data</button>
            <button type="button" class="px-6 py-2.5 bg-brand-gradient text-white text-sm font-semibold rounded-xl disabled:opacity-50" :disabled="loading" @click="reviewing = false; submit()">{{ loading ? 'Mengirim…' : 'Kirim Pengajuan' }}</button>
          </div>
        </div>
      </div>

      <p v-if="step < 5 && !stepValid && kurang.length" class="mt-6 text-sm text-slate-600">Belum lengkap: {{ kurang.join(', ') }}.</p>

      <!-- Actions -->
      <div v-if="step <= 5" class="mt-8 flex justify-between">
        <button v-if="step > 1" class="px-4 py-2.5 text-sm text-slate-500" :disabled="loading" @click="goBack">Kembali</button>
        <span v-else></span>
        <button v-if="step < 5" class="px-6 py-2.5 bg-brand-gradient text-white text-sm font-semibold rounded-xl shadow-card disabled:opacity-50" :disabled="!stepValid || loading" @click="nextStep">
          {{ step === 1 && isAuto && (ocrScanning || selfieScanning || selfieWaiting) ? 'Menunggu AI…' : loading ? 'Memproses…' : 'Berikutnya' }}
        </button>
        <button v-else class="px-6 py-2.5 bg-brand-gradient text-white text-sm font-semibold rounded-xl shadow-card disabled:opacity-50" :disabled="loading || !canSubmit" @click="reviewing = true">
          {{ loading ? 'Mengirim…' : 'Submit' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, h, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import ScoreBadge from '~/components/ui/ScoreBadge.vue'
import { EkycBatal, type KeadaanAi } from '~/composables/useEkyc'

const ekyc = useEkyc()
const { post, postFormData } = useApi()
const authStore = useAuthStore()
const router = useRouter()

// Metode dipilih di /kyc: otomatis (eKYC AI, hasil instan) atau manual (dicek tim Operasional)
const route = useRoute()
const isAuto = computed(() => route.query.metode !== 'manual')

const steps = computed(() => ['Verifikasi', 'Data Pribadi', 'Data Pekerjaan', 'Informasi Tambahan', 'Persyaratan & Ketentuan'])
const step = ref(1)
const loading = ref(false)
const error = ref('')
const sessionId = ref('')
const sessionAt = ref(0)

// Draf (foto + hasil AI + isian) agar tidak hilang saat tab dimuat ulang setelah membuka kamera/galeri,
// atau saat pengguna menekan tombol kembali di HP. Disimpan per pengguna & metode.
const draft = useEkycDraft(() => `${authStore.user?.id ?? 'anon'}:${isAuto.value ? 'auto' : 'manual'}`)
const restoring = ref(true)
const restoredNote = ref(false)
/** Sesi eKYC di server berlaku 60 menit; hasil AI lama hanya dipakai bila sesinya masih hidup. */
const SESSION_REUSE_MS = 50 * 60 * 1000

// Ambang skor dari API (config ekyc.thresholds); nilai awal = default server
const thr = ref({ ocr: 70, liveness: 80, face_match: 80, auto_approve: 85, min_reject: 50 })

// KTP + OCR (AI sekuritas-ai: Nanonets OCR)
const ktpFile = ref<File | null>(null)
const ktpPreview = ref('')
const localOcr = ref<any>(null)
const ocrScanning = ref(false)
const ocrResult = ref<any>(null)
const dukcapil = ref<any>(null)
const ktpError = ref('')

// Swafoto dengan KTP (AI: liveness + InsightFace face match)
const selfieFile = ref<File | null>(null)
const selfiePreview = ref('')
const livenessResult = ref<any>(null)
const faceResult = ref<any>(null)
const selfieScanning = ref(false)
const selfieStage = ref('')
const selfieError = ref('')
// Swafoto sudah dipilih tapi menunggu OCR KTP selesai (face match butuh foto KTP)
const selfieWaiting = computed(() => isAuto.value && !!selfieFile.value && !livenessResult.value && !selfieScanning.value && !selfieError.value && !ktpError.value && !bukanKtp.value)
const aiFailed = computed(() => !!ktpError.value || !!selfieError.value)

// Penghitung detik proses AI (server CPU: OCR ±30–60 dtk, pemeriksaan wajah ±2–15 dtk)
const now = ref(Date.now())
const aiKtp = ref<KeadaanAi | null>(null)
const aiWajah = ref<KeadaanAi | null>(null)
/** Waktu setempat saat keadaan AI terakhir diterima, supaya detiknya tetap berjalan di antara pemantauan. */
const aiKtpPada = ref(0)
const aiWajahPada = ref(0)
let ticker: ReturnType<typeof setInterval> | undefined
const lamaAi = (ai: KeadaanAi | null, pada: number) => (ai ? Math.max(0, Math.round(ai.berjalan + (now.value - pada) / 1000)) : 0)
const ktpElapsed = computed(() => lamaAi(aiKtp.value, aiKtpPada.value))
const selfieElapsed = computed(() => lamaAi(aiWajah.value, aiWajahPada.value))
/** AI tidak menemukan NIK: bukan e-KTP, terpotong, atau tidak terbaca. */
const bukanKtp = computed(() => isAuto.value && !!ocrResult.value && !ocrResult.value.nik)

// Data
const f = ref({ nik: '', mother_maiden_name: '', birth_date: '', gender: '', marital_status: '', education: '', address: '', province: '', city: '', postal_code: '', occupation: '', source_of_fund: '', income_level: '' })
const emp = ref({ affiliated: 'tidak', acting_as: 'diri_sendiri', company_name: '', position: '', business_field: '', work_years: 0, work_months: 0, office: { country: 'Indonesia', postal_code: '', province: '', city: '', address: '', phone: '', email: '' } })
const add = ref({ investment_objective: '', investment_experience: '', questions: Array(7).fill(false), know_from: '', fatca: Array(4).fill(false), tax_other: false })

const uploads = ref({ npwp: false, bank_book: false })
const agreeTnc = ref(false)
const agreeRdn = ref(false)
const reviewing = ref(false)

// Data tambahan mengikuti formulir CGS (disimpan di additional_info)
const acc = ref({ citizenship: 'WNI', product: 'saham_reguler', sales: '', full_name: '', birth_place: '', bank: '', bank_other: '', bank_number: '', bank_holder: '' })
const pri = ref({ service: 'full_online', religion: '', npwp_has: 'tidak', npwp: '', same_address: true, curr_address: '', curr_province: '', curr_city: '', curr_postal: '', phone: '' })
const banks = ['BCA', 'CIMB Niaga', 'Mandiri', 'BNI', 'BRI', 'BSI', 'Bank lainnya']
const salesReps = ['Andi Wijaya (Jakarta)', 'Rina Kartika (Jakarta)', 'Budi Hartono (Surabaya)', 'Sales Online']
const religions = ['Islam', 'Kristen', 'Katolik', 'Hindu', 'Buddha', 'Konghucu', 'Lainnya']
const services = [
  { v: 'full_service', t: 'Full Service', d: 'Transaksi lewat Sales Representative atau platform online LOTS.' },
  { v: 'full_online', t: 'Full Online', d: 'Transaksi hanya lewat platform online LOTS (mobile, web, desktop).' },
]
// RDN mengikuti bank tabungan: BCA → RDN BCA; syariah → CIMB Niaga Syariah; selain itu → CIMB Niaga
const rdn = computed(() => acc.value.product === 'saham_syariah' ? 'RDN CIMB Niaga Syariah' : acc.value.bank === 'BCA' ? 'RDN BCA' : 'RDN CIMB Niaga')

const questions = ['Apakah Anda/Keluarga memiliki rekening efek di Lotus?', 'Hubungan dengan pemegang saham, komisaris, direksi, atau karyawan Lotus?', 'Pemegang saham pengendali perusahaan yang punya rekening efek di Lotus?', 'Punya kendali atas salah satu rekening efek di Lotus?', 'Memiliki 5% atau lebih saham perusahaan publik?', 'Anda/Keluarga menduduki/dicalonkan posisi publik/politis (PEP)?', 'Data yang diberikan benar dan dapat dipertanggungjawabkan?']
const fatca = ['Saya Warga Negara Amerika Serikat', 'Saya pemegang green card', 'Saya tinggal di Amerika Serikat', 'U.S Indicia lainnya']

// signature pads
const sigCanvas = ref<HTMLCanvasElement | null>(null)
const parafCanvas = ref<HTMLCanvasElement | null>(null)
let sigPad: any = null, parafPad: any = null
const hasSig = ref(false), hasParaf = ref(false)

// camera (state parent)
const cameraFor = ref<'ktp' | 'selfie' | null>(null)
const videoEl = ref<HTMLVideoElement | null>(null)
const ktpInput = ref<HTMLInputElement | null>(null)
const selfieInput = ref<HTMLInputElement | null>(null)
let mediaStream: MediaStream | null = null

function onPick(e: Event, type: 'ktp' | 'selfie') {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = '' // agar memilih file yang sama lagi tetap memicu change
  if (file) setImage(file, type)
}
async function openCamera(which: 'ktp' | 'selfie', facing: 'environment' | 'user') {
  error.value = ''
  cameraFor.value = which
  try {
    mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing }, audio: false })
    await nextTick()
    if (videoEl.value) { videoEl.value.srcObject = mediaStream; await videoEl.value.play() }
  } catch { cameraFor.value = null; error.value = 'Tidak bisa akses kamera. Izinkan kamera atau pakai Unggah foto.' }
}
function capture(which: 'ktp' | 'selfie') {
  const v = videoEl.value; if (!v) return
  const c = document.createElement('canvas'); c.width = v.videoWidth || 1280; c.height = v.videoHeight || 720
  c.getContext('2d')!.drawImage(v, 0, 0, c.width, c.height)
  c.toBlob((b) => { if (b) setImage(new File([b], `${which}.jpg`, { type: 'image/jpeg' }), which); closeCamera() }, 'image/jpeg', 0.9)
}
function closeCamera() { mediaStream?.getTracks().forEach((t) => t.stop()); mediaStream = null; cameraFor.value = null }

async function startSession() {
  const s: any = await ekyc.createSession()
  sessionId.value = s.id
  sessionAt.value = Date.now()
  if (s.thresholds) thr.value = { ...thr.value, ...s.thresholds }
}

onMounted(async () => {
  if (!authStore.token) { router.push('/login'); return }
  // Setelah tab dimuat ulang, data user belum ada → dibutuhkan untuk kunci draf & cek status
  if (!authStore.user) { try { await authStore.fetchMe() } catch {} }
  // Sudah disetujui → tidak perlu buka rekening lagi
  if (authStore.user?.kyc_status === 'approved') { router.replace('/kyc'); return }
  await restoreDraft()
  restoring.value = false
  syncStepFromQuery()
  if (!isAuto.value) return
  ticker = setInterval(() => (now.value = Date.now()), 1000)
  const sesiLama = !!sessionId.value
  if (!sesiLama) {
    try { await startSession() }
    catch (e: any) {
      if ((e?.response?.status || e?.statusCode) === 401) { router.push('/login'); return }
      error.value = 'Sesi verifikasi belum bisa dibuat. Periksa sambungan internet, lalu muat ulang halaman.'
      return
    }
  }
  // Lanjutkan pemeriksaan AI yang terputus (mis. tab dimuat ulang saat AI masih membaca).
  // Sesi yang sama masih diperiksa di server, jadi cukup dipantau, foto tidak diunggah ulang.
  if (ktpFile.value && !ocrResult.value) runKtpOcr(ktpFile.value, sesiLama)
  else if (selfieFile.value && ocrResult.value?.nik && !faceResult.value) runSelfie(sesiLama)
})

async function restoreDraft() {
  const d = await draft.load()
  if (!d) return
  if (d.thr) thr.value = { ...thr.value, ...d.thr }
  if (d.f) f.value = { ...f.value, ...d.f }
  if (d.emp) emp.value = { ...emp.value, ...d.emp, office: { ...emp.value.office, ...(d.emp.office || {}) } }
  if (d.add) {
    const { _acc, _pri, ...rest } = d.add as any
    add.value = { ...add.value, ...rest }
    if (_acc) acc.value = { ...acc.value, ..._acc }
    if (_pri) pri.value = { ...pri.value, ..._pri }
  }
  if (d.ktp) {
    ktpFile.value = new File([d.ktp], d.ktpName || 'ktp.jpg', { type: d.ktp.type || 'image/jpeg' })
    ktpPreview.value = URL.createObjectURL(ktpFile.value)
  }
  if (d.selfie) {
    selfieFile.value = new File([d.selfie], d.selfieName || 'selfie.jpg', { type: d.selfie.type || 'image/jpeg' })
    selfiePreview.value = URL.createObjectURL(selfieFile.value)
  }
  if (isAuto.value && d.sessionId && Date.now() - d.sessionAt < SESSION_REUSE_MS) {
    sessionId.value = d.sessionId; sessionAt.value = d.sessionAt
    ocrResult.value = d.ocrResult || null
    localOcr.value = d.ocrResult ? normalizeOcr(d.ocrResult) : null
    dukcapil.value = d.dukcapil || null
    livenessResult.value = d.livenessResult || null
    faceResult.value = d.faceResult || null
  }
  restoredNote.value = !!(d.ktp || d.selfie)
}

let saveTimer: ReturnType<typeof setTimeout> | undefined
watch([isAuto, step, sessionId, ktpFile, selfieFile, ocrResult, dukcapil, livenessResult, faceResult, f, emp, add, acc, pri, thr], () => {
  if (restoring.value || step.value > 5) return
  clearTimeout(saveTimer)
  saveTimer = setTimeout(() => draft.save({
    step: step.value, sessionId: sessionId.value, sessionAt: sessionAt.value, thr: thr.value,
    ktp: ktpFile.value, ktpName: ktpFile.value?.name, selfie: selfieFile.value, selfieName: selfieFile.value?.name,
    ocrResult: ocrResult.value, dukcapil: dukcapil.value, livenessResult: livenessResult.value, faceResult: faceResult.value,
    f: f.value, emp: emp.value, add: { ...add.value, _acc: acc.value, _pri: pri.value },
  }), 300)
}, { deep: true })

// Langkah disimpan di URL (?langkah=N) agar tombol kembali di HP mundur satu langkah, bukan keluar halaman
function syncStepFromQuery() {
  let n = Math.min(Math.max(Number(route.query.langkah) || 1, 1), steps.value.length)
  if (n > 1 && !(ktpFile.value && selfieFile.value)) {
    n = 1
    const { langkah, ...query } = route.query
    router.replace({ query })
  }
  step.value = n
}
watch(() => route.query.langkah, () => { if (!restoring.value && step.value <= steps.value.length) syncStepFromQuery() })
function goStep(n: number) { router.push({ query: { ...route.query, langkah: String(n) } }) }
function goBack() {
  // Ada riwayat langkah sebelumnya di halaman ini → mundur lewat riwayat; selain itu ganti URL saja
  const back = String((window.history.state as any)?.back || '')
  if (back.includes('/pembukaan-rekening/ekyc')) router.back()
  else router.replace({ query: { ...route.query, langkah: String(step.value - 1) } })
}
onBeforeUnmount(() => { closeCamera(); clearInterval(ticker) })

/** Perkecil foto (maks. 1280 px sisi terpanjang): foto HP 12 MP lambat diunggah & diproses AI, dan bisa melebihi batas 5 MB. */
async function downscale(file: File, max = 1280): Promise<File> {
  try {
    const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' })
    const scale = Math.min(1, max / Math.max(bmp.width, bmp.height))
    if (scale === 1 && file.size <= 1.5 * 1024 * 1024) { bmp.close(); return file }
    const c = document.createElement('canvas')
    c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale)
    c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height); bmp.close()
    const blob = await new Promise<Blob | null>((resolve) => c.toBlob(resolve, 'image/jpeg', 0.9))
    return blob ? new File([blob], file.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' }) : file
  } catch { return file }
}

async function setImage(raw: File, type: 'ktp' | 'selfie') {
  const file = await downscale(raw)
  const url = URL.createObjectURL(file)
  if (type === 'ktp') {
    ktpFile.value = file; ktpPreview.value = url
    if (!isAuto.value) return
    // KTP diganti → hasil wajah lama tidak berlaku (dicocokkan ulang dengan KTP baru)
    livenessResult.value = null; faceResult.value = null; selfieError.value = ''
    runKtpOcr(file)
  } else {
    selfieFile.value = file; selfiePreview.value = url
    if (!isAuto.value) return
    livenessResult.value = null; faceResult.value = null; selfieError.value = ''
    nomorWajah++
    if (ocrResult.value?.nik && !ocrScanning.value) runSelfie()
  }
}

const MARITAL: Record<string, string> = { 'BELUM KAWIN': 'single', KAWIN: 'married', 'CERAI HIDUP': 'divorced', 'CERAI MATI': 'widowed' }

/** Normalisasi hasil OCR server (sekuritas-ai) → bentuk yang dipakai autofill. */
function normalizeOcr(o: any) {
  const g = String(o?.gender || '').toUpperCase()
  const r = o?.raw_ocr || {}
  return {
    nik: o?.nik || null, name: o?.name || null,
    birth_place: o?.birth_place || null, birth_date: o?.birth_date || null,
    gender: g.includes('PEREMPUAN') ? 'F' : g.includes('LAKI') ? 'M' : (o?.gender || null),
    address: o?.address || null, religion: o?.religion || null,
    marital_status: MARITAL[String(o?.marital_status || '').toUpperCase().trim()] || null, occupation: o?.occupation || null,
    rt_rw: o?.rt_rw || r.rt_rw || null, village: o?.village || r.kelurahan_desa || null, district: o?.district || r.kecamatan || null,
    province: r.province || null, city: r.city || null,
  }
}

// Nomor pemeriksaan: foto diganti atau pindah ke manual → pemeriksaan lama berhenti dipantau
let nomorKtp = 0
let nomorWajah = 0
const kode = (e: any) => e?.response?.status || e?.statusCode
const pesanAi = (e: any, bawaan: string) => e?.data?.message || (kode(e) ? bawaan : 'Foto belum terkirim. Periksa sambungan internet, lalu coba lagi.')

/** OCR e-KTP oleh AI (sekuritas-ai). Jalan begitu foto dipilih/diambil kamera. */
async function runKtpOcr(file: File, lanjutkan = false) {
  const nomor = ++nomorKtp
  const batal = () => nomor !== nomorKtp || !isAuto.value
  const onAi = (ai: KeadaanAi) => { aiKtp.value = ai; aiKtpPada.value = Date.now() }
  ktpError.value = ''; ocrScanning.value = true; aiKtp.value = null
  ocrResult.value = null; localOcr.value = null; dukcapil.value = null
  try {
    if (!sessionId.value) await startSession()
    let doc: any
    try {
      doc = lanjutkan ? (await ekyc.pantau(sessionId.value, 'ocr', onAi, batal)).document : await ekyc.ocr(sessionId.value, file, onAi, batal)
    } catch (e: any) {
      // Sesi habis (60 menit) atau pemeriksaan lama tidak ditemukan → kirim ulang sekali
      const habis = kode(e) === 409 || kode(e) === 404
      if (e instanceof EkycBatal || !(habis || (lanjutkan && e?.data?.code === 'hilang'))) throw e
      if (habis) await startSession()
      doc = await ekyc.ocr(sessionId.value, file, onAi, batal)
    }
    if (batal()) return
    ocrResult.value = doc
    localOcr.value = normalizeOcr(doc)
    if (doc?.nik) {
      try { dukcapil.value = (await ekyc.verifyNik(sessionId.value)).dukcapil } catch {}
      autofill()
    }
  } catch (e: any) {
    if (!(e instanceof EkycBatal)) ktpError.value = pesanAi(e, 'e-KTP belum bisa dibaca. Coba lagi atau gunakan foto yang lebih jelas.')
  } finally { if (nomor === nomorKtp) ocrScanning.value = false }
  // Swafoto yang sudah dipilih langsung diperiksa setelah KTP terbaca
  if (!batal() && ocrResult.value?.nik && selfieFile.value && !livenessResult.value) runSelfie()
}

/** Pemeriksaan swafoto oleh AI: liveness (+ NIK di KTP yang dipegang), lalu kecocokan wajah dengan foto e-KTP. */
async function runSelfie(lanjutkan = false) {
  if (!selfieFile.value || !ocrResult.value) return
  const nomor = ++nomorWajah
  const batal = () => nomor !== nomorWajah || !isAuto.value
  const onAi = (ai: KeadaanAi) => { aiWajah.value = ai; aiWajahPada.value = Date.now() }
  selfieError.value = ''; selfieScanning.value = true; aiWajah.value = null
  const sudahLiveness = lanjutkan && !!livenessResult.value
  if (!sudahLiveness) livenessResult.value = null
  faceResult.value = null
  try {
    if (!sudahLiveness) {
      selfieStage.value = 'AI memeriksa keaslian wajah,'
      let hasil: any
      try {
        hasil = lanjutkan ? (await ekyc.pantau(sessionId.value, 'liveness', onAi, batal)).selfie : await ekyc.liveness(sessionId.value, selfieFile.value, onAi, batal)
      } catch (e: any) {
        if (!lanjutkan || e?.data?.code !== 'hilang') throw e
        hasil = await ekyc.liveness(sessionId.value, selfieFile.value, onAi, batal)
      }
      if (batal()) return
      livenessResult.value = hasil
    }
    selfieStage.value = 'AI mencocokkan wajah dengan e-KTP,'
    const cocok = await ekyc.faceMatch(sessionId.value, onAi, batal)
    if (batal()) return
    faceResult.value = cocok
  } catch (e: any) {
    if (e instanceof EkycBatal) return
    if (kode(e) === 409) {
      // Sesi habis: mulai sesi baru dari pembacaan e-KTP; swafoto menyusul otomatis
      sessionId.value = ''; livenessResult.value = null
      if (ktpFile.value) runKtpOcr(ktpFile.value)
      return
    }
    if (e?.data?.code === 'face_not_found') livenessResult.value = null
    selfieError.value = pesanAi(e, 'Swafoto belum bisa diperiksa. Coba lagi atau ambil ulang foto.')
  } finally { if (nomor === nomorWajah) selfieScanning.value = false }
}

/** Jalan keluar saat AI gagal, penuh, atau terlalu lama: foto yang sudah ada ikut dibawa. */
function keManual() {
  nomorKtp++; nomorWajah++
  ocrScanning.value = false; selfieScanning.value = false
  ktpError.value = ''; selfieError.value = ''
  router.replace({ query: { metode: 'manual' } })
}

// Baris hasil baca AI (field utama + detail dari raw_ocr)
const ocrRows = computed(() => {
  const o = ocrResult.value || {}; const r = o.raw_ocr || {}
  const g = String(o.gender || '').toUpperCase()
  const d = o.birth_date ? new Date(o.birth_date) : null
  const tgl = d ? (isNaN(d.getTime()) ? String(o.birth_date) : d.toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })) : ''
  return [
    ['NIK', o.nik], ['Nama', o.name], ['Tempat, Tgl Lahir', [o.birth_place, tgl].filter(Boolean).join(', ')],
    ['Jenis Kelamin', g.includes('PEREMPUAN') ? 'Perempuan' : g.includes('LAKI') ? 'Laki-laki' : o.gender],
    ['Alamat', o.address], ['RT/RW', r.rt_rw], ['Kel/Desa', r.kelurahan_desa], ['Kecamatan', r.kecamatan],
    ['Kota/Kab', r.city], ['Provinsi', r.province], ['Agama', o.religion], ['Status Perkawinan', o.marital_status],
    ['Pekerjaan', o.occupation], ['Kewarganegaraan', r.nationality], ['Berlaku Hingga', r.valid_until],
  ].filter((row) => row[1])
})

// Perkiraan skor & keputusan (rumus sama dengan server: 20% OCR, 35% liveness, 45% face match)
const estimate = computed(() => {
  if (!ocrResult.value || !livenessResult.value || !faceResult.value) return null
  const score = Math.round(Number(ocrResult.value.ocr_confidence || 0) * 0.2 + Number(livenessResult.value.liveness_score || 0) * 0.35
    + Number(faceResult.value.face_match_score || 0) * 0.45)
  const hardFail = ocrResult.value.is_blur || ocrResult.value.is_low_light || ocrResult.value.is_screenshot
    || livenessResult.value.is_printed_photo || livenessResult.value.is_replay || !livenessResult.value.liveness_passed
  if (hardFail || score < thr.value.min_reject)
    return { score, label: 'Kemungkinan ditolak', hint: 'Ulangi foto e-KTP/swafoto agar lebih jelas', cls: 'bg-red-50 border-red-200 text-red-700' }
  if (score >= thr.value.auto_approve && faceResult.value.face_matched)
    return { score, label: 'Lolos verifikasi otomatis', hint: `Skor ≥ ${thr.value.auto_approve}`, cls: 'bg-emerald-50 border-emerald-200 text-emerald-700' }
  return { score, label: 'Akan direview tim Operasional', hint: `Skor ${thr.value.min_reject}–${thr.value.auto_approve - 1}`, cls: 'bg-amber-50 border-amber-200 text-amber-700' }
})

const decisionLabel = (d: string) => ({ approved: 'lolos verifikasi otomatis', review: 'perlu direview tim Operasional', rejected: 'tidak lolos verifikasi otomatis' } as Record<string, string>)[d] || d

function autofill() {
  const o = localOcr.value || {}
  if (o.name && !acc.value.full_name) acc.value.full_name = o.name
  if (o.name && !acc.value.bank_holder) acc.value.bank_holder = o.name
  if (o.birth_place && !acc.value.birth_place) acc.value.birth_place = o.birth_place
  const agama = religions.find((x) => x.toUpperCase() === String(o.religion || '').toUpperCase().trim())
  if (agama && !pri.value.religion) pri.value.religion = agama
  const d = dukcapil.value?.data || {}
  if (o.nik) f.value.nik = o.nik
  if (o.birth_date || d.tgl_lahir) f.value.birth_date = o.birth_date || d.tgl_lahir
  if (o.gender || d.kelamin) f.value.gender = o.gender || (String(d.kelamin).toUpperCase().includes('PEREMPUAN') ? 'F' : 'M')
  if (o.marital_status) f.value.marital_status = o.marital_status
  const parts = [o.address, o.rt_rw ? `RT/RW ${o.rt_rw}` : '', o.village ? `Kel. ${o.village}` : '', o.district || d.kecamatan ? `Kec. ${o.district || d.kecamatan}` : ''].filter(Boolean)
  if (parts.length) f.value.address = parts.join(', ')
  if (d.provinsi || o.province) f.value.province = d.provinsi || o.province
  if (d.kabupaten || o.city) f.value.city = d.kabupaten || o.city
  if (d.kode_pos) f.value.postal_code = String(d.kode_pos)
}

const stepValid = computed(() => {
  if (step.value === 1) return !!ktpFile.value && !!selfieFile.value && !ocrScanning.value && !selfieScanning.value && !selfieWaiting.value && !bukanKtp.value
    && !!acc.value.full_name && /^\d{16}$/.test(f.value.nik) && !!f.value.mother_maiden_name && !!f.value.gender && !!f.value.birth_date && !!acc.value.birth_place
    && !!acc.value.bank && !!acc.value.bank_number && !!acc.value.bank_holder && (acc.value.bank !== 'Bank lainnya' || !!acc.value.bank_other)
  if (step.value === 2) return !!f.value.marital_status && !!f.value.education && !!pri.value.religion && !!f.value.address && !!f.value.province && !!f.value.city && pri.value.phone.length >= 9
    && (pri.value.npwp_has === 'tidak' || pri.value.npwp.length >= 15) && (pri.value.same_address || (!!pri.value.curr_address && !!pri.value.curr_city))
  if (step.value === 3) return f.value.occupation && f.value.source_of_fund && f.value.income_level && emp.value.company_name
  if (step.value === 4) return !!add.value.investment_objective && !!add.value.investment_experience && !!add.value.know_from
  return true
})
/** Isian wajib yang masih kosong, supaya tombol yang belum aktif ada penjelasannya. */
const kurang = computed(() => {
  const k: string[] = []
  const wajib = (ada: unknown, nama: string) => { if (!ada) k.push(nama) }
  if (step.value === 1) {
    wajib(ktpFile.value && !bukanKtp.value, 'foto e-KTP'); wajib(selfieFile.value, 'swafoto')
    wajib(acc.value.full_name, 'nama lengkap'); wajib(/^\d{16}$/.test(f.value.nik), 'NIK 16 digit'); wajib(f.value.mother_maiden_name, 'nama ibu kandung')
    wajib(f.value.gender, 'jenis kelamin'); wajib(acc.value.birth_place, 'tempat lahir'); wajib(f.value.birth_date, 'tanggal lahir')
    wajib(acc.value.bank && (acc.value.bank !== 'Bank lainnya' || acc.value.bank_other), 'bank'); wajib(acc.value.bank_number, 'nomor rekening'); wajib(acc.value.bank_holder, 'nama pemilik rekening')
  } else if (step.value === 2) {
    wajib(pri.value.religion, 'agama'); wajib(pri.value.npwp_has === 'tidak' || pri.value.npwp.length >= 15, 'nomor NPWP'); wajib(f.value.marital_status, 'status perkawinan'); wajib(f.value.education, 'pendidikan')
    wajib(f.value.address, 'alamat'); wajib(f.value.province, 'provinsi'); wajib(f.value.city, 'kota')
    wajib(pri.value.same_address || (pri.value.curr_address && pri.value.curr_city), 'alamat terkini'); wajib(pri.value.phone.length >= 9, 'nomor handphone')
  } else if (step.value === 3) {
    wajib(f.value.occupation, 'pekerjaan'); wajib(f.value.source_of_fund, 'sumber dana'); wajib(emp.value.company_name, 'nama perusahaan'); wajib(f.value.income_level, 'pendapatan per tahun')
  } else if (step.value === 4) {
    wajib(add.value.investment_objective, 'tujuan investasi'); wajib(add.value.investment_experience, 'pengalaman investasi'); wajib(add.value.know_from, 'dari mana mengetahui Lotus')
  }
  return k
})
const label = (opts: Record<string, string>, v: string) => opts[v] || v
const reviewRows = computed(() => [
  { t: 'Verifikasi', rows: [
    ['Kewarganegaraan', acc.value.citizenship], ['Produk', label({ saham_reguler: 'Saham - Reguler', saham_syariah: 'Saham - Syariah', obligasi: 'Obligasi' }, acc.value.product)],
    ['Sales', acc.value.sales || 'Langsung online'], ['Nama', acc.value.full_name], ['NIK', f.value.nik], ['Ibu kandung', f.value.mother_maiden_name],
    ['Lahir', [acc.value.birth_place, f.value.birth_date].filter(Boolean).join(', ')], ['Rekening', `${acc.value.bank === 'Bank lainnya' ? acc.value.bank_other : acc.value.bank} ${acc.value.bank_number} a.n. ${acc.value.bank_holder}`], ['RDN', rdn.value],
  ] },
  { t: 'Data Pribadi', rows: [
    ['Layanan', label({ full_service: 'Full Service', full_online: 'Full Online' }, pri.value.service)], ['Agama', pri.value.religion], ['NPWP', pri.value.npwp_has === 'ada' ? pri.value.npwp : 'Tidak ada'],
    ['Alamat KTP', [f.value.address, f.value.city, f.value.province, f.value.postal_code].filter(Boolean).join(', ')],
    ['Alamat terkini', pri.value.same_address ? 'Sama dengan KTP' : [pri.value.curr_address, pri.value.curr_city].filter(Boolean).join(', ')], ['Handphone', pri.value.phone], ['Email', authStore.user?.email || ''],
  ] },
  { t: 'Data Pekerjaan', rows: [['Perusahaan', emp.value.company_name], ['Jabatan', emp.value.position], ['Bidang usaha', emp.value.business_field]] },
])
const canSubmit = computed(() => agreeTnc.value && agreeRdn.value && hasSig.value && hasParaf.value)

async function nextStep() {
  error.value = ''
  goStep(step.value + 1)
}

async function submit() {
  error.value = ''
  loading.value = true
  try {
    // 1) Otomatis: skor eKYC akhir (butuh OCR & pemeriksaan wajah AI berhasil di langkah 1)
    let verified = false
    if (isAuto.value && ocrResult.value && livenessResult.value && faceResult.value) {
      try { verifyResult.value = (await ekyc.verify(sessionId.value)).result; verified = true } catch { verified = false }
    }
    // Manual, atau AI gagal/tidak lengkap → kirim foto apa adanya, pengajuan direview tim Operasional
    if (!verified) {
      for (const [type, file] of [['ktp', ktpFile.value], ['selfie', selfieFile.value]] as const) {
        if (!file) continue
        const fd = new FormData(); fd.append('type', type); fd.append('file', file)
        await postFormData('/kyc/upload', fd)
      }
    }
    // 2) tanda tangan & paraf
    await uploadPad('signature', sigPad, 'signature.png')
    await uploadPad('paraf', parafPad, 'paraf.png')
    // 3) submit data lengkap; eKYC lolos → langsung disetujui (hasil instan)
    const objMap: any = { keuntungan: 'pertumbuhan_aset', jangka_panjang: 'pertumbuhan_aset', penghasilan: 'pendapatan_rutin', spekulasi: 'other', lainnya: 'other' }
    const res: any = await post('/kyc/submit', {
      ...f.value, investment_objective: objMap[add.value.investment_objective] || 'other', employment: emp.value,
      additional_info: { ...add.value, account: { ...acc.value, rdn: rdn.value }, personal: pri.value },
    })
    autoApproved.value = !!res?.data?.auto_approved
    try { await authStore.fetchMe() } catch {}
    step.value = 6
    clearTimeout(saveTimer)
    await draft.clear()
  } catch (e: any) {
    reviewing.value = false
    const rinci = e?.data?.errors ? (Object.values(e.data.errors) as string[][])[0]?.[0] : ''
    error.value = rinci || e?.data?.message || 'Pengajuan belum terkirim. Periksa sambungan internet, lalu kirim lagi; isian Anda tetap tersimpan.'
    window.scrollTo({ top: 0 })
  } finally { loading.value = false }
}
const verifyResult = ref<any>(null)
const autoApproved = ref(false)
const resultText = computed(() => {
  if (autoApproved.value) return 'Identitas Anda lolos verifikasi otomatis dan data pembukaan rekening disetujui. Tim kami sedang mendaftarkan SID Anda ke KSEI (S-INVEST); Anda akan menerima email saat rekening siap dipakai bertransaksi.'
  if (verifyResult.value?.decision === 'rejected') return 'Verifikasi otomatis belum lolos. Pengajuan Anda tetap diteruskan ke tim Operasional untuk diperiksa manual maksimal 1×24 jam kerja.'
  if (verifyResult.value) return 'Hasil AI perlu dicek ulang oleh tim Operasional. Anda akan menerima email hasilnya maksimal 1×24 jam kerja.'
  return 'Data pembukaan rekening Anda sedang diperiksa tim Operasional maksimal 1×24 jam kerja. Hasilnya dikirim lewat email.'
})

// ---- tanda tangan ----
async function setupPads() {
  const { default: SignaturePad } = await import('signature_pad')
  const init = (c: HTMLCanvasElement | null, onEnd: () => void) => {
    if (!c) return null
    const ratio = Math.max(window.devicePixelRatio || 1, 1)
    c.width = c.offsetWidth * ratio; c.height = c.offsetHeight * ratio; c.getContext('2d')!.scale(ratio, ratio)
    const p = new SignaturePad(c, { penColor: '#00214A', minWidth: 1, maxWidth: 2.5 })
    p.addEventListener('endStroke', onEnd); return p
  }
  sigPad = init(sigCanvas.value, () => (hasSig.value = !sigPad.isEmpty()))
  parafPad = init(parafCanvas.value, () => (hasParaf.value = !parafPad.isEmpty()))
}
/** Unggah gambar tanda tangan/paraf ke kanvas (alternatif menggambar, seperti tombol Upload di CGS). */
function loadPadImage(e: Event, w: 'sig' | 'paraf') {
  const file = (e.target as HTMLInputElement).files?.[0]; (e.target as HTMLInputElement).value = ''
  const pad = w === 'sig' ? sigPad : parafPad
  if (!file || !pad) return
  const reader = new FileReader()
  reader.onload = () => pad.fromDataURL(String(reader.result), { ratio: 1, width: pad.canvas.offsetWidth, height: pad.canvas.offsetHeight }).then(() => {
    if (w === 'sig') hasSig.value = true; else hasParaf.value = true
  })
  reader.readAsDataURL(file)
}
function clearPad(w: 'sig' | 'paraf') { if (w === 'sig') { sigPad?.clear(); hasSig.value = false } else { parafPad?.clear(); hasParaf.value = false } }
watch(step, (s) => { if (s === 5) requestAnimationFrame(setupPads) })

function dataUrlToFile(u: string, n: string): File {
  const [head, b64] = u.split(','); const mime = head.match(/:(.*?);/)?.[1] || 'image/png'
  const bin = atob(b64); const arr = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i)
  return new File([arr], n, { type: mime })
}
async function uploadPad(type: string, pad: any, name: string) {
  if (!pad || pad.isEmpty()) return
  const fd = new FormData(); fd.append('type', type); fd.append('file', dataUrlToFile(pad.toDataURL('image/png'), name))
  await postFormData('/kyc/upload', fd)
}

// ---- inline components ----
const Check = (props: { ok: boolean; text: string }) =>
  h('span', { class: `inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs ${props.ok ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}` },
    `${props.ok ? '✓' : '✗'} ${props.text}`)
Check.props = ['ok', 'text']
const F = (props: { label: string }, { slots }: any) => h('div', {}, [h('label', { class: 'block text-xs font-semibold text-slate-600 mb-1.5' }, props.label), slots.default?.()])

const Upload = (props: any, { emit }: any) => {
  const onChange = async (e: Event) => {
    const file = (e.target as HTMLInputElement).files?.[0]; if (!file) return
    const fd = new FormData(); fd.append('type', props.type); fd.append('file', file)
    try { await postFormData('/kyc/upload', fd); emit('uploaded') } catch (err: any) { emit('err', err?.data?.message || 'Gagal upload.') }
  }
  return h('label', { class: `block border-2 border-dashed rounded-xl p-4 text-center cursor-pointer ${props.done ? 'border-primary-400 bg-primary-50' : 'border-slate-300 hover:border-primary-400'}` }, [
    h('p', { class: 'text-sm font-semibold text-slate-700' }, props.label),
    h('p', { class: `text-xs mt-1 ${props.done ? 'text-primary-600' : 'text-slate-400'}` }, props.done ? '✓ Terunggah' : 'Klik ambil/pilih foto'),
    h('input', { type: 'file', accept: 'image/*', class: 'hidden', onChange }),
  ])
}
Upload.props = ['label', 'type', 'done']
Upload.emits = ['uploaded', 'err']

useHead({ title: 'Pembukaan Rekening — Lotus' })
</script>

<style scoped>
.fld { @apply w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-400; }
</style>
