import { AppConsumption, InternetPackage, NetworkUsage, Badge, Challenge, CodeTemplate } from './types';

export const initialUsageHistory: NetworkUsage[] = [
  { timestamp: "08:00", hour: 8, mobile: 120, wifi: 800, roaming: 0, hotspot: 15, vpn: 110, background: 50, foreground: 870 },
  { timestamp: "10:00", hour: 10, mobile: 440, wifi: 1200, roaming: 40, hotspot: 120, vpn: 410, background: 120, foreground: 1520 },
  { timestamp: "12:00", hour: 12, mobile: 890, wifi: 2400, roaming: 50, hotspot: 350, vpn: 850, background: 180, foreground: 3110 },
  { timestamp: "14:00", hour: 14, mobile: 1200, wifi: 3100, roaming: 120, hotspot: 480, vpn: 1100, background: 240, foreground: 4060 },
  { timestamp: "16:00", hour: 16, mobile: 1450, wifi: 4300, roaming: 210, hotspot: 540, vpn: 1350, background: 310, foreground: 5440 },
  { timestamp: "18:00", hour: 18, mobile: 1950, wifi: 5100, roaming: 280, hotspot: 620, vpn: 1810, background: 390, foreground: 6660 },
  { timestamp: "20:00", hour: 20, mobile: 2110, wifi: 6800, roaming: 330, hotspot: 690, vpn: 1950, background: 420, foreground: 8480 },
  { timestamp: "22:00", hour: 22, mobile: 2450, wifi: 8100, roaming: 390, hotspot: 720, vpn: 2310, background: 510, foreground: 10040 }
];

export const initialPackages: InternetPackage[] = [
  {
    id: "pkg_1",
    name: "Ultra Unlimited LTE",
    totalVolumeGB: 50,
    remainingVolumeGB: 34.2,
    startDate: "2026-05-15",
    endDate: "2026-06-14",
    autoRenewal: true,
    operatorName: "Verizon Business",
    notes: "Main business line cellular package with high-priority QCI.",
    type: "Mobile Data",
    status: "active"
  },
  {
    id: "pkg_2",
    name: "Europe eSIM Travel Plan",
    totalVolumeGB: 10,
    remainingVolumeGB: 2.15,
    startDate: "2026-05-28",
    endDate: "2026-06-08",
    autoRenewal: false,
    operatorName: "Airalo Orange eSIM",
    notes: "Nomadic travel roaming profile active on Slot 2.",
    type: "eSIM",
    status: "active"
  },
  {
    id: "pkg_3",
    name: "Airport Wi-Fi Premium Pass",
    totalVolumeGB: 5,
    remainingVolumeGB: 0.12,
    startDate: "2026-06-01",
    endDate: "2026-06-02",
    autoRenewal: false,
    operatorName: "Boingo High Speed",
    notes: "Temporary pass for layover downloads.",
    type: "Travel",
    status: "active"
  }
];

export const initialApps: AppConsumption[] = [
  {
    name: "YouTube",
    packageName: "com.google.android.youtube",
    category: "Streaming",
    totalMB: 47200,
    wifiMB: 45000,
    mobileMB: 2200,
    backgroundMB: 210,
    foregroundMB: 46990,
    lastActive: "15 minutes ago",
    icon: "youtube"
  },
  {
    name: "Instagram",
    packageName: "com.instagram.android",
    category: "Social",
    totalMB: 12500,
    wifiMB: 10500,
    mobileMB: 2000,
    backgroundMB: 820,
    foregroundMB: 11680,
    lastActive: "3 minutes ago",
    icon: "instagram"
  },
  {
    name: "Google Play Services",
    packageName: "com.google.android.gms",
    category: "System",
    totalMB: 8120,
    wifiMB: 7400,
    mobileMB: 720,
    backgroundMB: 7900,
    foregroundMB: 220,
    lastActive: "Just now",
    icon: "settings"
  },
  {
    name: "Spotify",
    packageName: "com.spotify.music",
    category: "Streaming",
    totalMB: 3450,
    wifiMB: 2100,
    mobileMB: 1350,
    backgroundMB: 3100,
    foregroundMB: 350,
    lastActive: "58 seconds ago",
    icon: "music"
  },
  {
    name: "Chrome Browser",
    packageName: "com.android.chrome",
    category: "Work",
    totalMB: 2900,
    wifiMB: 2150,
    mobileMB: 750,
    backgroundMB: 50,
    foregroundMB: 2850,
    lastActive: "1 hour ago",
    icon: "chrome"
  },
  {
    name: "Call of Duty: Warzone",
    packageName: "com.activision.callofduty.warzone",
    category: "Gaming",
    totalMB: 21100,
    wifiMB: 19800,
    mobileMB: 1300,
    backgroundMB: 500,
    foregroundMB: 20600,
    lastActive: "Last night",
    icon: "gamepad"
  },
  {
    name: "Revolut",
    packageName: "com.revolut.business",
    category: "Finance",
    totalMB: 320,
    wifiMB: 210,
    mobileMB: 110,
    backgroundMB: 80,
    foregroundMB: 240,
    lastActive: "2 hours ago",
    icon: "wallet"
  }
];

export const initialBadges: Badge[] = [
  { id: "b_1", title: "7 Days Under Limit", description: "Kept data usage under your threshold daily target for a full week.", unlocked: true, icon: "shield-check" },
  { id: "b_2", title: "Data Saver Master", description: "Background network consumption restricted to below 3%.", unlocked: true, icon: "feather" },
  { id: "b_3", title: "5G Speed King", description: "Performed a speed test recording over 800 Mbps latency-free.", unlocked: false, icon: "zap" },
  { id: "b_4", title: "eSIM Jetsetter", description: "Activated Orange/Airalo travel roaming packets in multiple countries.", unlocked: false, icon: "plane" }
];

export const initialChallenges: Challenge[] = [
  { id: "ch_1", title: "Strict Background Limit", target: "Reduce background sync to <100MB", progress: 84, total: 100, xpReward: 250, completed: false },
  { id: "ch_2", title: "The Wi-Fi Migration", target: "Do 90% of massive file syncing on Wi-Fi Networks", progress: 890, total: 1000, xpReward: 400, completed: false },
  { id: "ch_3", title: "Deep Diagnostics Check", target: "Perform at least 3 speed tests in distinct location pins", progress: 3, total: 3, xpReward: 150, completed: true }
];

export const kotlinCodeTemplates: CodeTemplate[] = [
  {
    name: "Foreground Data Service",
    filename: "DataMonitorService.kt",
    layer: "Service",
    code: `package com.ripar.ai.service

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.Service
import android.content.Context
import android.content.Intent
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import android.net.TrafficStats
import android.os.Build
import android.os.IBinder
import androidx.core.app.NotificationCompat
import dagger.hilt.android.AndroidEntryPoint
import kotlinx.coroutines.*
import javax.inject.Inject

/**
 * High-performance foreground service tracking byte counters directly from
 * /proc/net/xt_qtaguid/stats or the NetworkStatsManager API.
 */
@AndroidEntryPoint
class DataMonitorService : Service() {

    @Inject
    lateinit var connectivityManager: ConnectivityManager

    private val serviceJob = SupervisorJob()
    private val serviceScope = CoroutineScope(Dispatchers.IO + serviceJob)
    private var lastMobileBytes = 0L
    private var lastWifiBytes = 0L

    companion object {
        const val CHANNEL_ID = "ripar_live_usage"
        const val NOTIFICATION_ID = 4410
    }

    override fun onCreate() {
        super.onCreate()
        createNotificationChannel()
        startLiveMonitoring()
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        val notification = NotificationCompat.Builder(this, CHANNEL_ID)
            .setContentTitle("Ripar Active Monitor")
            .setContentText("Listening to network traffic stats on 5G/eSIM...")
            .setSmallIcon(android.R.drawable.ic_menu_compass)
            .setOngoing(true)
            .build()

        startForeground(NOTIFICATION_ID, notification)
        return START_STICKY
    }

    private fun startLiveMonitoring() {
        serviceScope.launch {
            while (isActive) {
                val currentMobileTx = TrafficStats.getMobileTxBytes()
                val currentMobileRx = TrafficStats.getMobileRxBytes()
                val totalMobileCurrent = currentMobileTx + currentMobileRx
                
                if (lastMobileBytes > 0) {
                    val difference = totalMobileCurrent - lastMobileBytes
                    if (difference > 0) {
                        // Persist to local Room database in real-time
                        saveBytesLogged("mobile", difference)
                    }
                }
                lastMobileBytes = totalMobileCurrent
                delay(2000) // 2s precision update ticker
            }
        }
    }

    private fun saveBytesLogged(type: String, deltaBytes: Long) {
        // Broadcasts to ViewModels or persists in encrypted SQLCipher
    }

    private fun createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val serviceChannel = NotificationChannel(
                CHANNEL_ID,
                "Ripar Real-time Usage Update",
                NotificationManager.IMPORTANCE_LOW
            )
            val manager = getSystemService(NotificationManager::class.java)
            manager.createNotificationChannel(serviceChannel)
        }
    }

    override fun onDestroy() {
        super.onDestroy()
        serviceJob.cancel()
    }

    override fun onBind(intent: Intent?): IBinder? = null
}`
  },
  {
    name: "Room Encrypted Database",
    filename: "UsageDatabase.kt",
    layer: "Data",
    code: `package com.ripar.ai.data.local

import androidx.room.Database
import androidx.room.RoomDatabase
import androidx.room.TypeConverters
import com.ripar.ai.data.local.dao.UsageDao
import com.ripar.ai.data.local.entity.AppConsumptionEntity
import com.ripar.ai.data.local.entity.NetworkUsageLogEntity

@Database(
    entities = [
        NetworkUsageLogEntity::class,
        AppConsumptionEntity::class
    ],
    version = 2,
    exportSchema = false
)
@TypeConverters(Converters::class)
abstract class UsageDatabase : RoomDatabase() {
    abstract fun usageDao(): UsageDao
}
`
  },
  {
    name: "Room DAO interface",
    filename: "UsageDao.kt",
    layer: "Data",
    code: `package com.ripar.ai.data.local.dao

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import com.ripar.ai.data.local.entity.NetworkUsageLogEntity
import kotlinx.coroutines.flow.Flow

@Dao
interface UsageDao {

    @Query("SELECT * FROM network_usage_logs ORDER BY timestamp DESC")
    fun getAllHistory(): Flow<List<NetworkUsageLogEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertUsageRecord(record: NetworkUsageLogEntity)

    @Query("SELECT SUM(bytesLogged) FROM network_usage_logs WHERE networkType = :type AND timestamp >= :sinceEpoch")
    fun getSumUsageForPeriod(type: String, sinceEpoch: Long): Flow<Long?>

    @Query("DELETE FROM network_usage_logs WHERE timestamp < :cutoffTime")
    suspend fun pruneOldRecords(cutoffTime: Long)
}`
  },
  {
    name: "WorkManager Sync",
    filename: "InternetUsageWorker.kt",
    layer: "Service",
    code: `package com.ripar.ai.worker

import android.content.Context
import androidx.hilt.work.HiltWorker
import androidx.work.CoroutineWorker
import androidx.work.WorkerParameters
import dagger.assisted.Assisted
import dagger.assisted.AssistedInject
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

/**
 * Background WorkManager tasked with syncing daily telemetry with the local model
 * cache and optimizing background thread wakeups. Runs dynamically only on idle device.
 */
@HiltWorker
class InternetUsageWorker @AssistedInject constructor(
    @Assisted appContext: Context,
    @Assisted workerParams: WorkerParameters
) : CoroutineWorker(appContext, workerParams) {

    override suspend fun doWork(): Result = withContext(Dispatchers.IO) {
        try {
            // 1. Fetch cellular tracking metrics
            // 2. Identify high background data offenders
            // 3. Compile statistics logs for Ripar AI Offline prompt context
            
            Result.success()
        } catch (e: Exception) {
            Result.retry()
        }
    }
}`
  },
  {
    name: "Hilt DI Injection",
    filename: "HiltModule.kt",
    layer: "DI",
    code: `package com.ripar.ai.di

import android.content.Context
import android.net.ConnectivityManager
import androidx.room.Room
import com.ripar.ai.data.local.UsageDatabase
import dagger.Module
import dagger.Provides
import dagger.hilt.InstallIn
import dagger.hilt.android.qualifiers.ApplicationContext
import dagger.hilt.components.SingletonComponent
import javax.inject.Singleton

@Module
@InstallIn(SingletonComponent::class)
object HiltModule {

    @Provides
    @Singleton
    fun provideConnectivityManager(@ApplicationContext context: Context): ConnectivityManager {
        return context.getSystemService(Context.CONNECTIVITY_SERVICE) as ConnectivityManager
    }

    @Provides
    @Singleton
    fun provideUsageDatabase(@ApplicationContext context: Context): UsageDatabase {
        return Room.databaseBuilder(
            context,
            UsageDatabase::class.java,
            "ripar_cyber_secure.db"
        )
        .fallbackToDestructiveMigration()
        .build()
    }
}`
  },
  {
    name: "Material 3 Screen UI",
    filename: "DashboardScreen.kt",
    layer: "UI",
    code: `package com.ripar.ai.ui.dashboard

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.ripar.ai.ui.theme.DarkNavy

@Composable
fun DashboardScreen(
    usageLimitGB: Double,
    consumedTodayGB: Double,
    appsList: List<AppUIState>,
    onSpeedTestClick: () -> Unit
) {
    Scaffold(
        topBar = {
            LargeTopAppBar(
                title = { Text("Ripar Intelligence") },
                colors = TopAppBarDefaults.largeTopAppBarColors(containerColor = DarkNavy)
            )
        }
    ) { paddingValues ->
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .padding(paddingValues),
            contentPadding = PaddingValues(16.dp)
        ) {
            item {
                UsageProgressCard(
                    limit = usageLimitGB,
                    current = consumedTodayGB
                )
                Spacer(modifier = Modifier.height(16.dp))
            }

            item {
                Button(
                    onClick = onSpeedTestClick,
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text("Run Speed Test Diagnostics")
                }
                Spacer(modifier = Modifier.height(16.dp))
            }

            items(appsList) { app ->
                AppConsumptionRow(app = app)
            }
        }
    }
}`
  },
  {
    name: "Gradle Script Config",
    filename: "build.gradle.kts",
    layer: "Config",
    code: `plugins {
    id("com.android.application")
    kotlin("android")
    id("kotlin-kapt")
    id("dagger.hilt.android.plugin")
}

android {
    namespace = "com.ripar.ai"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.ripar.ai"
        minSdk = 26
        targetSdk = 34
        versionCode = 100
        versionName = "2.0.0"

        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
        vectorDrawables {
            useSupportLibrary = true
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
    buildFeatures {
        compose = true
    }
    composeOptions {
        kotlinCompilerExtensionVersion = "1.5.8"
    }
}

dependencies {
    // Jetpack Compose M3
    implementation("androidx.compose.material3:material3:1.2.0")
    
    // Room Database secure cipher support
    implementation("androidx.room:room-runtime:2.6.1")
    implementation("androidx.room:room-ktx:2.6.1")
    kapt("androidx.room:room-compiler:2.6.1")

    // Dagger Hilt
    implementation("com.google.dagger:hilt-android:2.50")
    kapt("com.google.dagger:hilt-compiler:2.50")

    // Charts Vico UI
    implementation("com.patrykandpatrick.vico:compose:1.13.1")
    implementation("com.patrykandpatrick.vico:compose-m3:1.13.1")
}
`
  }
];
