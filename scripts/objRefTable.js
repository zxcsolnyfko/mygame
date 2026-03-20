const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.Platform,
		C3.Behaviors.scrollto,
		C3.Behaviors.bound,
		C3.Behaviors.Fade,
		C3.Plugins.Text,
		C3.Behaviors.Anchor,
		C3.Plugins.Tilemap,
		C3.Behaviors.solid,
		C3.Plugins.TiledBg,
		C3.Plugins.System.Cnds.EveryTick,
		C3.Plugins.Sprite.Acts.SetPosToObject,
		C3.Behaviors.Platform.Cnds.IsJumping,
		C3.Plugins.Sprite.Acts.SetAnim,
		C3.Behaviors.Platform.Cnds.IsFalling,
		C3.Behaviors.Platform.Cnds.IsMoving,
		C3.Behaviors.Platform.Cnds.IsOnFloor,
		C3.Plugins.Sprite.Acts.SetWidth,
		C3.Behaviors.Platform.Exps.VectorX,
		C3.Plugins.Sprite.Exps.Width,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Behaviors.Fade.Acts.StartFade,
		C3.Plugins.System.Acts.AddVar,
		C3.Plugins.System.Cnds.Every,
		C3.Behaviors.Platform.Acts.SimulateControl,
		C3.Plugins.Text.Acts.SetText,
		C3.Plugins.System.Acts.RestartLayout,
		C3.Plugins.System.Acts.ResetEventVar,
		C3.Plugins.System.Cnds.CompareVar
	];
};
self.C3_JsPropNameTable = [
	{HeroAnim: 0},
	{Платформер: 0},
	{СледитьЗа: 0},
	{ОграничитьСценой: 0},
	{HeroBase: 0},
	{Угасание: 0},
	{Coin: 0},
	{EnemyAnim: 0},
	{EnemyBase: 0},
	{Якорь: 0},
	{Текст: 0},
	{Твёрдый: 0},
	{КартаТайлов: 0},
	{ТайловыйФон: 0},
	{score: 0}
];

self.InstanceType = {
	HeroAnim: class extends self.ISpriteInstance {},
	HeroBase: class extends self.ISpriteInstance {},
	Coin: class extends self.ISpriteInstance {},
	EnemyAnim: class extends self.ISpriteInstance {},
	EnemyBase: class extends self.ISpriteInstance {},
	Текст: class extends self.ITextInstance {},
	КартаТайлов: class extends self.ITilemapInstance {},
	ТайловыйФон: class extends self.ITiledBackgroundInstance {}
}