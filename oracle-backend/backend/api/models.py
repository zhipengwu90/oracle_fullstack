from django.db import models


class Topic(models.Model):
    """
    Maps to the existing "topics" table in the myapp_v1 schema.

    managed = False -> Django never creates/alters/drops this table via
    migrations; it only reads/writes rows. The bare db_table = 'topics'
    resolves to myapp_v1.topics through the connection search_path
    (DB_SCHEMA=myapp_v1, set in settings.py / .env).

    tp_id is BigAutoField (not BigIntegerField) because the column is an
    identity column: an auto field is left out of INSERTs so Postgres
    assigns it. url and the ai_* queue columns were added by
    sql/topics_upgrade.sql.

    "Ask AI" is a queue, not a live call: the API sets ai_status='pending',
    and scripts/ai_worker.py on the host runs Claude Code and writes back
    ai_suggestion with status 'done' (or the error text with 'error').
    """
    AI_PENDING = 'pending'
    AI_RUNNING = 'running'
    AI_DONE = 'done'
    AI_ERROR = 'error'

    tp_id = models.BigAutoField(primary_key=True)
    source = models.TextField(blank=True, null=True)
    content = models.TextField(blank=True, null=True)
    url = models.TextField(blank=True, null=True)
    created_date = models.DateField(blank=True, null=True)
    ai_suggestion = models.TextField(blank=True, null=True)
    ai_status = models.TextField(blank=True, null=True)
    ai_question = models.TextField(blank=True, null=True)
    ai_requested_at = models.DateTimeField(blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'topics'


class TrackedStock(models.Model):
    """
    Maps to "stock_watch" (created by sql/stocks_schema.sql): one row per
    symbol a logged-in user follows on the Stocks page. Prices are never
    stored - they're fetched live (see stock_quotes.py).

    symbol is the Yahoo Finance ticker: Canadian listings carry an exchange
    suffix (SHOP.TO, XIC.TO, ...), US ones don't (AAPL, VOO).
    """
    MARKET_CA = 'CA'
    MARKET_US = 'US'
    TYPE_STOCK = 'stock'
    TYPE_ETF = 'etf'

    id = models.BigAutoField(primary_key=True)
    user = models.ForeignKey('auth.User', on_delete=models.CASCADE, db_column='user_id')
    symbol = models.CharField(max_length=20)
    market = models.CharField(max_length=2)
    asset_type = models.CharField(max_length=10)
    name = models.CharField(max_length=200, blank=True, null=True)
    position = models.IntegerField(default=0)  # the user's own order; ties fall back to id
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        managed = False
        db_table = 'stock_watch'
        unique_together = (('user', 'symbol'),)

    def __str__(self):
        return self.symbol


class StockHolding(models.Model):
    """
    Maps to "stock_holding" (created by sql/stocks_schema.sql): one row per
    purchase a user entered on the Stocks page's My holdings tab, so one
    symbol can have many rows at different prices. Independent of
    TrackedStock. price is per share, in the listing's currency.
    """
    id = models.BigAutoField(primary_key=True)
    user = models.ForeignKey('auth.User', on_delete=models.CASCADE, db_column='user_id')
    symbol = models.CharField(max_length=20)
    market = models.CharField(max_length=2)
    asset_type = models.CharField(max_length=10)
    name = models.CharField(max_length=200, blank=True, null=True)
    shares = models.DecimalField(max_digits=18, decimal_places=6)
    price = models.DecimalField(max_digits=18, decimal_places=6)
    bought_on = models.DateField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        managed = False
        db_table = 'stock_holding'

    def __str__(self):
        return f'{self.symbol} x {self.shares}'


class StockAlert(models.Model):
    """
    Maps to "stock_alert" (created by sql/stocks_schema.sql): "tell me when
    SYMBOL goes below/above TARGET". manage.py check_price_alerts (cron)
    sends an ntfy push when it fires and switches it off; the user can turn
    it back on. target is in the listing's currency.
    """
    BELOW = 'below'
    ABOVE = 'above'

    id = models.BigAutoField(primary_key=True)
    user = models.ForeignKey('auth.User', on_delete=models.CASCADE, db_column='user_id')
    symbol = models.CharField(max_length=20)
    market = models.CharField(max_length=2)
    asset_type = models.CharField(max_length=10)
    name = models.CharField(max_length=200, blank=True, null=True)
    direction = models.CharField(max_length=5)
    target = models.DecimalField(max_digits=18, decimal_places=6)
    active = models.BooleanField(default=True)
    triggered_at = models.DateTimeField(blank=True, null=True)
    triggered_price = models.DecimalField(max_digits=18, decimal_places=6, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        managed = False
        db_table = 'stock_alert'

    def is_hit(self, price):
        if self.direction == self.BELOW:
            return price <= self.target
        return price >= self.target

    def __str__(self):
        return f'{self.symbol} {self.direction} {self.target}'


class StockNotify(models.Model):
    """
    Maps to "stock_notify" (created by sql/stocks_schema.sql): the ntfy topic
    a user's price alerts are pushed to. One row per user; none = no pushes.
    """
    user = models.OneToOneField('auth.User', on_delete=models.CASCADE, db_column='user_id', primary_key=True)
    ntfy_topic = models.CharField(max_length=64)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        managed = False
        db_table = 'stock_notify'

    def __str__(self):
        return f'{self.user} -> {self.ntfy_topic}'


# ---------------------------------------------------------------------------
# Portfolio content. All tables created by hand via sql/portfolio_schema.sql
# (see that file) and edited through Django Admin, not manage.py migrate -
# same managed = False convention as Topic above.
# ---------------------------------------------------------------------------

class Profile(models.Model):
    """Maps to "portfolio_profile". Singleton: exactly one row."""
    full_name = models.CharField(max_length=150)
    role_title = models.CharField(max_length=200)
    hero_heading = models.CharField(max_length=200)
    hero_bio = models.TextField()
    about_heading = models.CharField(max_length=200, default='About Me')
    about_bio = models.TextField()
    hero_image = models.ImageField(upload_to='portfolio/profile/', max_length=255, blank=True, null=True)
    about_image = models.ImageField(upload_to='portfolio/profile/', max_length=255, blank=True, null=True)
    email = models.EmailField(blank=True, null=True)
    location = models.CharField(max_length=150, blank=True, null=True)
    resume_url = models.URLField(max_length=500, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        managed = False
        db_table = 'portfolio_profile'

    def __str__(self):
        return self.full_name


class Stat(models.Model):
    """Maps to "portfolio_stat" -- About-page counters (e.g. "20+ Projects")."""
    label = models.CharField(max_length=100)
    value = models.IntegerField()
    suffix = models.CharField(max_length=10, default='+')
    display_order = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        managed = False
        db_table = 'portfolio_stat'
        ordering = ['display_order', 'id']

    def __str__(self):
        return f'{self.label}: {self.value}{self.suffix}'


class Skill(models.Model):
    """Maps to "portfolio_skill". is_featured -> shown as a hero tech badge."""
    name = models.CharField(max_length=100)
    category = models.CharField(max_length=100, blank=True, null=True)
    is_featured = models.BooleanField(default=False)
    display_order = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        managed = False
        db_table = 'portfolio_skill'
        ordering = ['display_order', 'id']

    def __str__(self):
        return self.name


class Experience(models.Model):
    """Maps to "portfolio_experience". end_date = NULL means "Present"."""
    position = models.CharField(max_length=200)
    company = models.CharField(max_length=200)
    company_url = models.URLField(max_length=500, blank=True, null=True)
    location = models.CharField(max_length=150, blank=True, null=True)
    start_date = models.DateField()
    end_date = models.DateField(blank=True, null=True)
    description = models.TextField()
    display_order = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        managed = False
        db_table = 'portfolio_experience'
        ordering = ['display_order', 'id']

    def __str__(self):
        return f'{self.position} @ {self.company}'


class Tag(models.Model):
    """Maps to "portfolio_tag" -- shared vocabulary used to filter projects."""
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=110, unique=True)

    class Meta:
        managed = False
        db_table = 'portfolio_tag'
        ordering = ['name']

    def __str__(self):
        return self.name


class Project(models.Model):
    """Maps to "portfolio_project"."""
    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True)
    description = models.TextField()
    image = models.ImageField(upload_to='portfolio/projects/', max_length=255, blank=True, null=True)
    project_url = models.URLField(max_length=500, blank=True, null=True)
    github_url = models.URLField(max_length=500, blank=True, null=True)
    app_store_url = models.URLField(max_length=500, blank=True, null=True)
    is_internal = models.BooleanField(default=False)
    is_in_progress = models.BooleanField(default=False)
    display_order = models.IntegerField(default=0)
    tags = models.ManyToManyField(Tag, through='ProjectTag', related_name='projects', blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        managed = False
        db_table = 'portfolio_project'
        ordering = ['display_order', 'id']

    def __str__(self):
        return self.title


class ProjectTag(models.Model):
    """
    Maps to "portfolio_project_tag", the through table for Project.tags.
    Plain two-FK through table, so ProjectAdmin.filter_horizontal can manage
    it directly without a separate inline.
    """
    project = models.ForeignKey(Project, on_delete=models.CASCADE, db_column='project_id')
    tag = models.ForeignKey(Tag, on_delete=models.CASCADE, db_column='tag_id')

    class Meta:
        managed = False
        db_table = 'portfolio_project_tag'
        unique_together = (('project', 'tag'),)


class SocialLink(models.Model):
    """Maps to "portfolio_social_link" -- e.g. GitHub/LinkedIn/email links."""
    platform = models.CharField(max_length=50)
    label = models.CharField(max_length=100)
    url = models.CharField(max_length=500)
    display_order = models.IntegerField(default=0)

    class Meta:
        managed = False
        db_table = 'portfolio_social_link'
        ordering = ['display_order', 'id']

    def __str__(self):
        return self.label
