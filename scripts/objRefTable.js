const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.solid,
		C3.Behaviors.EightDir,
		C3.Behaviors.Bullet,
		C3.Behaviors.destroy,
		C3.Plugins.Text,
		C3.Plugins.TiledBg,
		C3.Plugins.Particles,
		C3.Plugins.Audio,
		C3.Plugins.System.Cnds.CompareVar,
		C3.Plugins.System.Acts.CreateObject,
		C3.Plugins.System.Acts.AddVar,
		C3.Plugins.Audio.Acts.Play,
		C3.Plugins.System.Cnds.Compare,
		C3.Plugins.System.Acts.SetVar,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Cnds.EveryTick,
		C3.Plugins.Text.Acts.SetText,
		C3.Plugins.System.Acts.Wait,
		C3.Plugins.System.Acts.ResetGlobals,
		C3.Plugins.System.Acts.RestartLayout,
		C3.Plugins.Sprite.Cnds.OnDestroyed,
		C3.Plugins.Audio.Acts.StopAll,
		C3.Behaviors.Bullet.Acts.SetEnabled,
		C3.Plugins.Particles.Acts.SetVisible,
		C3.Behaviors.EightDir.Cnds.IsMoving
	];
};
self.C3_JsPropNameTable = [
	{Sprite: 0},
	{Solid: 0},
	{"8Direction": 0},
	{paddle: 0},
	{Bullet: 0},
	{DestroyOutsideLayout: 0},
	{ball: 0},
	{brick: 0},
	{scoretext: 0},
	{Walls: 0},
	{TiledBackground: 0},
	{Death: 0},
	{Deathholeparticles: 0},
	{Killparticles: 0},
	{Audio: 0},
	{x: 0},
	{y: 0},
	{score: 0}
];

self.InstanceType = {
	Sprite: class extends self.ISpriteInstance {},
	paddle: class extends self.ISpriteInstance {},
	ball: class extends self.ISpriteInstance {},
	brick: class extends self.ISpriteInstance {},
	scoretext: class extends self.ITextInstance {},
	Walls: class extends self.ISpriteInstance {},
	TiledBackground: class extends self.ITiledBackgroundInstance {},
	Death: class extends self.ISpriteInstance {},
	Deathholeparticles: class extends self.IParticlesInstance {},
	Killparticles: class extends self.IParticlesInstance {},
	Audio: class extends self.IInstance {}
}